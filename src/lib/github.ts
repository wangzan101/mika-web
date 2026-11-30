// GitHub 数据：Star 数、最新版本、APK 下载地址和大小。
// 构建时取一次写进页面（失败就用默认值），浏览器里再实时刷新一次。

export const API = 'https://api.github.com/repos/wangzan101/Mika';

export type Asset = { url: string; size: number };
export type GitHubData = {
  stars?: number;
  tag?: string;
  date?: string;
  releaseUrl?: string;
  apk?: Asset;
  apkArm?: Asset;
};

type RawAsset = { name: string; browser_download_url: string; size: number };
type RawRelease = { draft: boolean; prerelease: boolean; tag_name: string; published_at: string; html_url: string; assets?: RawAsset[] };

/** 从 releases 列表里挑最新的正式版（没有就用最新预发布），以及通用版和 arm64 版 APK。 */
export function pickRelease(releases: RawRelease[]): Pick<GitHubData, 'tag' | 'date' | 'releaseUrl' | 'apk' | 'apkArm'> {
  const rels = releases.filter((r) => !r.draft);
  const r = rels.find((x) => !x.prerelease) ?? rels[0];
  if (!r) return {};
  const apks = (r.assets ?? []).filter((a) => /\.apk$/i.test(a.name));
  const arm = apks.find((a) => /-arm64\.apk$/i.test(a.name));
  const uni = apks.find((a) => !/-(arm64|armeabi|x86|x86_64)[^.]*\.apk$/i.test(a.name)) ?? apks[0];
  const asset = (a?: RawAsset) => (a ? { url: a.browser_download_url, size: a.size } : undefined);
  return {
    tag: r.tag_name,
    date: r.published_at,
    releaseUrl: r.html_url,
    apk: asset(uni),
    apkArm: arm && arm !== uni ? asset(arm) : undefined,
  };
}

export async function fetchGitHub(timeoutMs = 10000): Promise<GitHubData> {
  const get = async (path: string) => {
    const res = await fetch(API + path, { headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  };
  const [repo, rels] = await Promise.allSettled([get(''), get('/releases?per_page=20')]);
  const data: GitHubData = {};
  if (repo.status === 'fulfilled') data.stars = repo.value.stargazers_count;
  if (rels.status === 'fulfilled' && Array.isArray(rels.value)) Object.assign(data, pickRelease(rels.value));
  return data;
}

export const formatStars = (n: number) => (n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n));
export const formatMB = (bytes: number) => Math.round(bytes / 1048576) + ' MB';

// 构建时两个语言页共用一次请求
let buildData: Promise<GitHubData> | undefined;
export const getBuildData = () => (buildData ??= fetchGitHub().catch(() => ({})));
