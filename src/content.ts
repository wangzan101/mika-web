// 官网全部文案。以 Mika 仓库 README.md（英文）和 docs/readme/README.zh-CN.md（中文）为准，改 README 时同步改这里。
// media 指 public/media 下的文件名（不带扩展名）；kind 为 video 时有 .mp4 + .jpg 海报，image 时是 .webp 截图。

export type Lang = 'zh' | 'en';
export type Media = { name: string; kind: 'video' | 'image' };

export const REPO = 'https://github.com/wangzan101/Mika';
export const RELEASES = `${REPO}/releases/latest`;

const v = (name: string): Media => ({ name, kind: 'video' });
const img = (name: string): Media => ({ name, kind: 'image' });

export const copy = {
  zh: {
    htmlLang: 'zh-CN',
    title: 'Mika · 住在你手机里的 AI 助手',
    description: '说一句话，Mika 在一块看不见的后台屏上把事办完：操作 App、上网、跑代码、出图、接打电话。开源免费，不用 Root，没有服务器。',
    skip: '跳到正文',
    nav: { caps: '能做什么', anywhere: '怎么叫它', trust: '隐私', get: '下载', dl: '下载 APK', switchLang: 'EN', switchLabel: 'Switch to English' },
    hero: {
      tag: '开源免费 · 不用 Root',
      h1a: '说一句话，',
      h1b: '它在后台办完。',
      sub: 'Mika 是住在你手机里的 AI 助手：操作 App、上网、跑代码、出图、接打电话。它在一块看不见的屏幕上干活，你的手机照常用。',
      dl: '下载 APK',
      star: 'Star on GitHub',
      stats: [
        { k: 'stars', label: 'GitHub Star' },
        { k: '#1', label: 'Kotlin 日榜 / 周榜' },
        { k: '0', label: 'Mika 服务器' },
      ],
      you: '你的屏幕 · 照常用',
      bot: '后台屏 · Mika 在干活',
      duoAlt: '真实录屏：左边是你照常在用的手机屏幕，右边是 Mika 在后台屏上发微信',
    },
    film: {
      kicker: '一分钟看懂',
      h: '你刷你的手机，它办它的事。',
      sub: '说「比比附近三家奶茶，做成表格」，Mika 在后台屏上打开外卖 App 逐家比价，再把表格交回对话。',
      alt: 'Mika 介绍动画：说一句话，Mika 在后台屏上逐家比价，做成表格；接着是三段真机录屏',
    },
    caps: {
      kicker: '它能做什么',
      h: '一句话，八类事。',
      sub: '下面都是测试机上的真实录屏和截图。',
      items: [
        { t: '操作任意 App', say: '美团上点一份上次那家的外卖', d: '像人一样看屏幕、找按钮，不用 App 开放接口。刷着视频点胶囊说，视频不停；停在下单前等你同意。', m: v('app-capsule-order') },
        { t: '上网查资料', say: '对比 iPhone 17 Pro 和小米 17 Pro，做成表格', d: '内置电脑版浏览器，登录过的网站保持登录，能下载上传。翻完官网和评测，表格附上来源。', m: v('web-compare-phones') },
        { t: '文件与计算', say: '看看上个月钱都花哪了，画个图', d: '每个对话一个 Linux 沙箱，能跑 Python、Node 和 shell。回你一张图和几句结论。', m: v('files-bill-chart') },
        { t: '生成图片和视频', say: '给周末的读书会做一张海报', d: '出图，另附能直接打印的 A4 PDF。画图用 OpenAI 或 Gemini，做视频用火山方舟 Seedance，都用你自己的 Key。', m: img('gen-poster') },
        { t: '接打电话', say: '打给王师傅，问明天几点能来修空调', d: '来电它替你接，要办的事它替你打，挂断后给你摘要和待办。', m: img('phone-auto-answer') },
        { t: '读写手机数据', say: '最近 7 天我刷得最多的是哪几个 App？', d: '日历、短信、通讯录、使用统计直接读写，不开 App，几秒出结果。删除、发短信前先问你。', m: v('data-app-usage') },
        { t: '定时自动化', say: '每天 8 点看看新开的 issue，挑出 bug 排个序', d: '建好定时任务，到点自己办。签到、降价提醒都能交给它。', m: img('auto-daily-issues') },
        { t: '越用越懂你', say: '以后咖啡都少冰', d: '说一次，以后都记得；演示一遍，它就学会，办成的事变成技能。', m: v('memory-preference') },
      ],
    },
    anywhere: {
      kicker: '在哪都能叫它',
      h: '不用打开 Mika，也能叫它干活。',
      items: [
        { t: '悬浮胶囊 · 问这一屏', d: '在别的 App 里点一下胶囊，把眼前这一屏发给它：「把前三家都在大众点评收藏」。', m: v('app-ask-screen-save') },
        { t: '人在外面，微信里发一句', d: '结果发回微信；飞书也一样。', m: v('remote-wechat') },
        { t: '电脑上的 AI 也能派活', d: 'Claude Code、Codex 一句话，手机上就办起来。', m: v('remote-computer'), wide: true },
      ],
      more: [
        { t: '长按电源键', d: '设成默认数字助理后，长按就叫出来，自动带上当前这一屏。' },
        { t: '电话', d: '替你接听、替你拨打，挂断后整理摘要和跟进消息。' },
      ],
    },
    wall: {
      kicker: '真实成品',
      h: '它真的会干活。',
      sub: '全部来自测试机的真实录屏，隐私内容已打码。',
      items: [
        { t: '开屏广告，一闪就跳过', m: v('skip-splash-ad') },
        { t: '问这一屏：「这个怎么回」', m: v('ask-screen-reply') },
        { t: '票据照片合成一个 PDF', m: v('files-receipts-pdf') },
        { t: '演示一遍，它就学会了', m: v('teach-skill') },
        { t: '读书会海报，附 A4 PDF', m: img('gen-poster') },
        { t: '两款手机对比表，附来源', m: v('web-compare-phones') },
      ],
    },
    trust: {
      kicker: '放心用',
      h1: '你的手机，',
      h2: '直连你选的模型。',
      sub: '中间没有 Mika 服务器。你说的话和屏幕内容，只发给你设置的模型服务商。',
      points: [
        { t: '没有 Mika 服务器', d: 'API Key 和记忆在手机上加密保存，对话和运行记录留在本机，检查更新只连 GitHub。' },
        { t: '花钱前先问你', d: '默认「询问模式」：下单、付款前一定停下来等你点头，其余直接办。也可以切到「自主模式」。' },
        { t: '不用 Root', d: '一个 APK 装上就能用，不用一直连电脑。登录、验证码、付款交给你。' },
        { t: '代码全部公开', d: 'Apache-2.0 开源，它在做什么，你可以自己去 GitHub 上看。' },
      ],
      models: '模型你来选',
      modelsSub: '填一把 API Key，或者直接用 ChatGPT、xAI、OpenRouter 账号登录。模型按服务商的价格计费，Mika 本身不收钱。',
      providers: ['DeepSeek', '通义千问', 'Kimi', '智谱', '火山方舟', 'MiniMax', 'OpenAI', 'Anthropic', 'Gemini', 'xAI', 'OpenRouter', 'Mistral', '硅基流动', '腾讯混元', 'Ollama', 'LM Studio'],
    },
    get: {
      kicker: '免费下载',
      h: '装上，说句话试试。',
      dl: '下载 APK',
      arm: 'arm64 版',
      latest: '最新版本',
      notes: '更新说明',
      reqs: ['聊天、上网、处理文件：安卓 10 及以上', '操作手机 App：安卓 12 及以上，推荐安卓 14+'],
      stepsH: '三步开始',
      steps: [
        { t: '安装', d: '下载 APK 装到手机上。' },
        { t: '接上模型', d: '设置 › 模型，填一把 API Key，或者用 ChatGPT、xAI、OpenRouter 账号登录。' },
        { t: '要它操作 App', d: '跟着「设置手机操作」向导，在手机上配对一次无线调试。只聊天、上网、处理文件可以跳过。' },
      ],
      tryIt: '然后试试说：「帮我订明早 9:40 和 10:00 的闹钟」。',
      agentH: '手边有电脑？',
      agentD: '把这句话发给电脑上的 AI 助手，它会替你装好：',
      agentPrompt: '请按 https://github.com/wangzan101/Mika/blob/main/docs/install-with-agent.md 的步骤，帮我把 Mika 安装到通过 USB 连着的安卓手机上。',
      copy: '复制',
      copied: '已复制',
      starH: '喜欢，就点颗星',
      starD: 'Mika 没有服务器，也没有推广预算。Star 是它被更多人看到的方式。',
    },
    foot: {
      risk: '自动操作第三方 App 和网站可能违反其用户协议，请自行判断；重要的事请用询问模式并检查结果。',
      disclaimer: '免责声明',
      disclaimerUrl: `${REPO}/blob/main/docs/disclaimer.md`,
      by: '王赞 和贡献者们',
      links: [
        { t: '文档', u: `${REPO}/blob/main/docs/README.md` },
        { t: '反馈问题', u: `${REPO}/issues/new/choose` },
        { t: '参与贡献', u: `${REPO}/blob/main/.github/CONTRIBUTING.zh-CN.md` },
      ],
    },
    mobileBar: '下载 Mika',
    sizeUnit: 'MB',
  },

  en: {
    htmlLang: 'en',
    title: 'Mika · The AI assistant that lives in your phone',
    description: 'Say one sentence and Mika gets it done on a hidden background screen: it operates apps, browses the web, runs code, makes images and handles calls. Open source, free, no root, no server.',
    skip: 'Skip to content',
    nav: { caps: 'What it does', anywhere: 'Call it', trust: 'Privacy', get: 'Download', dl: 'Download APK', switchLang: '中文', switchLabel: '切换到中文' },
    hero: {
      tag: 'Open source · Free · No root',
      h1a: 'Say one sentence.',
      h1b: 'It gets it done.',
      sub: 'Mika is the AI assistant that lives in your phone. It operates apps, browses the web, runs code, makes images and handles calls, all on a hidden background screen, so you keep using your phone as usual.',
      dl: 'Download APK',
      star: 'Star on GitHub',
      stats: [
        { k: 'stars', label: 'GitHub stars' },
        { k: '#1', label: 'Kotlin daily & weekly' },
        { k: '0', label: 'Mika servers' },
      ],
      you: 'Your screen · still yours',
      bot: 'Background screen · Mika at work',
      duoAlt: 'Real screen recording: your phone screen on the left, Mika sending a WeChat message on its background screen on the right',
    },
    film: {
      kicker: 'In one minute',
      h: 'You keep scrolling. It gets the job done.',
      sub: 'Say "compare three milk tea shops nearby and make a table", and Mika opens a delivery app on its background screen, compares them one by one and hands back a table.',
      alt: 'Mika intro animation: one sentence, Mika compares shops on its background screen and builds a table, followed by three real screen recordings',
    },
    caps: {
      kicker: 'What it can do',
      h: 'One sentence. Eight kinds of things.',
      sub: 'Everything here is a real screen recording or screenshot from a test phone.',
      items: [
        { t: 'Operate any app', say: 'Order the same takeout as last time on Meituan', d: 'Reads the screen and finds buttons like a person, no per-app integration. Said from the capsule while a video plays; it stops before checkout for your OK.', m: v('app-capsule-order') },
        { t: 'Browse the web', say: 'Compare the iPhone 17 Pro and Xiaomi 17 Pro in a table', d: 'A built-in desktop-class browser that stays signed in, downloads and uploads. Reads official sites and reviews; sources included.', m: v('web-compare-phones') },
        { t: 'Files and computing', say: 'Where did my money go last month? Draw a chart', d: 'Each conversation has a Linux sandbox that runs Python, Node and shell. Replies with a chart and takeaways.', m: v('files-bill-chart') },
        { t: 'Images and videos', say: "Make a poster for this weekend's book club", d: 'Plus an A4 PDF ready to print. Images with OpenAI or Gemini, videos with Volcengine Ark Seedance, all on your own key.', m: img('gen-poster') },
        { t: 'Answer and place calls', say: 'Call the repairman and ask when he can fix the AC tomorrow', d: 'It answers calls for you and makes calls to get things done. You get a summary and to-dos after hang-up.', m: img('phone-auto-answer') },
        { t: 'Phone data', say: 'Which apps did I use most in the last 7 days?', d: 'Reads and writes calendar, messages, contacts and usage stats directly. No app opened, done in seconds. Asks before deleting or texting.', m: v('data-app-usage') },
        { t: 'Automation', say: 'Every day at 8, check new issues and rank the bugs', d: 'Sets up a scheduled task that runs on time. Daily check-ins and price-drop alerts too.', m: img('auto-daily-issues') },
        { t: 'Gets better with use', say: 'From now on, always less ice in my coffee', d: 'Say it once, remembered for good. Show it once and it learns, turning finished tasks into skills.', m: v('memory-preference') },
      ],
    },
    anywhere: {
      kicker: 'Call it from anywhere',
      h: "You don't even need to open Mika.",
      items: [
        { t: 'Floating capsule · Ask about this screen', d: 'In any app, tap the capsule and send it what you are looking at: "save the top three on Dianping".', m: v('app-ask-screen-save') },
        { t: 'Out and about? Send one line in WeChat', d: 'Results come back to WeChat; Feishu works too.', m: v('remote-wechat') },
        { t: 'AI agents on your computer can hand it tasks', d: 'One sentence in Claude Code or Codex and it gets done on the phone.', m: v('remote-computer'), wide: true },
      ],
      more: [
        { t: 'Long-press power', d: 'Once Mika is the default digital assistant, long-press to call it with the current screen attached.' },
        { t: 'Phone calls', d: 'Answers and places calls for you, then writes up a summary and follow-up messages.' },
      ],
    },
    wall: {
      kicker: 'Real results',
      h: 'It actually does the work.',
      sub: 'All real recordings from a test phone, with private content blurred. Several demos use apps popular in China; Mika works with any app.',
      items: [
        { t: 'Splash ads, skipped in a blink', m: v('skip-splash-ad') },
        { t: 'Ask about this screen: "how should I reply?"', m: v('ask-screen-reply') },
        { t: "This month's receipts in one PDF", m: v('files-receipts-pdf') },
        { t: 'Show it once and it learns', m: v('teach-skill') },
        { t: 'Book club poster, plus an A4 PDF', m: img('gen-poster') },
        { t: 'Two phones compared, sources included', m: v('web-compare-phones') },
      ],
    },
    trust: {
      kicker: 'Peace of mind',
      h1: 'Your phone talks',
      h2: 'straight to your model.',
      sub: 'There is no Mika server in between. What you say and what is on your screen go only to the model provider you set up.',
      points: [
        { t: 'No Mika server', d: 'API keys and memories are stored encrypted on the phone; conversations and run records stay on the device; update checks only contact GitHub.' },
        { t: 'Asks before spending', d: 'By default Ask mode checks with you before placing orders or paying, and just does everything else. Autonomous mode is there if you want it.' },
        { t: 'No root', d: 'One APK, no computer kept plugged in. Logins, verification codes and payments are handed to you.' },
        { t: 'Fully open source', d: 'Apache-2.0. Want to know what it does? Read the code on GitHub.' },
      ],
      models: 'Pick your model',
      modelsSub: 'Enter an API key, or just sign in with a ChatGPT, xAI or OpenRouter account. Models are billed at the provider\'s prices; Mika itself is free.',
      providers: ['DeepSeek', 'Qwen', 'Kimi', 'Zhipu', 'Volcengine Ark', 'MiniMax', 'OpenAI', 'Anthropic', 'Gemini', 'xAI', 'OpenRouter', 'Mistral', 'Groq', 'Cloudflare Workers AI', 'Ollama', 'LM Studio'],
    },
    get: {
      kicker: 'Free download',
      h: 'Install it. Say something.',
      dl: 'Download APK',
      arm: 'arm64 build',
      latest: 'Latest',
      notes: 'Release notes',
      reqs: ['Chat, web and files: Android 10 or later', 'Operating apps: Android 12 or later, Android 14+ recommended'],
      stepsH: 'Get started in three steps',
      steps: [
        { t: 'Install', d: 'Download the APK and install it on your phone.' },
        { t: 'Connect a model', d: 'In Settings › Model, enter an API key, or sign in with a ChatGPT, xAI or OpenRouter account.' },
        { t: 'To operate phone apps', d: 'Follow the "Set up phone control" wizard and pair wireless debugging once. Skip this if you only want chat, web and files.' },
      ],
      tryIt: 'Then try saying: "Set alarms for 9:40 and 10:00 tomorrow morning".',
      agentH: 'Have a computer handy?',
      agentD: 'Send this to the AI agent on it and it will set everything up for you:',
      agentPrompt: 'Follow https://github.com/wangzan101/Mika/blob/main/docs/install-with-agent.en.md to install Mika on the Android phone connected over USB.',
      copy: 'Copy',
      copied: 'Copied',
      starH: 'Like it? Give it a star',
      starD: 'Mika has no server and no marketing budget. Stars are how more people find it.',
    },
    foot: {
      risk: 'Operating third-party apps and websites automatically may break their terms of service, so use your own judgment. For anything important, use Ask mode and check the results.',
      disclaimer: 'Disclaimer',
      disclaimerUrl: `${REPO}/blob/main/docs/disclaimer.en.md`,
      by: 'Wang Zan and contributors',
      links: [
        { t: 'Docs', u: `${REPO}/blob/main/docs/README.en.md` },
        { t: 'Report an issue', u: `${REPO}/issues/new/choose` },
        { t: 'Contribute', u: `${REPO}/blob/main/.github/CONTRIBUTING.md` },
      ],
    },
    mobileBar: 'Download Mika',
    sizeUnit: 'MB',
  },
} as const;

export type Copy = (typeof copy)[Lang];
