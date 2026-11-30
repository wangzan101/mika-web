// 从 Mika 仓库同步 README 录屏到 public/media：动画 webp 转成 mp4 + 首帧海报，静态 webp 原样复制。
// 用法：node scripts/sync-media.mjs [Mika 仓库路径，默认 ../Mika]
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const mika = resolve(process.argv[2] || '../Mika');
const src = join(mika, 'docs/media/readme');
const out = resolve('public/media');
mkdirSync(out, { recursive: true });

// 动画 webp 文件里有 ANIM 块
const isAnimated = (file) => readFileSync(file).includes(Buffer.from('ANIM'));

for (const name of readdirSync(src).filter((f) => f.endsWith('.webp'))) {
  const base = name.replace(/\.webp$/, '');
  const file = join(src, name);
  if (!isAnimated(file)) {
    copyFileSync(file, join(out, name));
    console.log('copy ', name);
    continue;
  }
  const mp4 = join(out, base + '.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
    '-crf', '26', '-preset', 'slow', '-movflags', '+faststart', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', mp4]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp4, '-frames:v', '1', '-q:v', '4', join(out, base + '.jpg')]);
  console.log('video', name);
}

// 首屏两屏演示 hero-you / hero-bg 是本仓库自己的录屏，直接放在 public/media，不在这里同步。
// 海报：介绍片首帧是白屏，取第 3 秒
execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', '3', '-i', join(out, 'hero.mp4'), '-frames:v', '1', '-q:v', '4', join(out, 'hero.jpg')]);
