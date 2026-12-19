export interface RankEntry {
  rank: number;
  model: string;
  shortName: string;
  tier: string;
  org: string;
  logo: string;
  index: number;
  ciLow: number;
  ciHigh: number;
  isNew?: boolean;
}

export const TOP_15_MODELS: RankEntry[] = [
  {rank: 1, model: 'Claude Fable 5.2 (Max)', shortName: 'Claude Fable 5.2', tier: 'Max', org: 'Anthropic', logo: 'logos/anthropic.svg', index: 1431, ciLow: 1398, ciHigh: 1463},
  {rank: 2, model: 'GPT-6.3 Astra (Max)', shortName: 'GPT-6.3 Astra', tier: 'Max', org: 'OpenAI', logo: 'logos/openai.svg', index: 1385, ciLow: 1344, ciHigh: 1427},
  {rank: 3, model: 'Claude Opus 5.5 (Max)', shortName: 'Claude Opus 5.5', tier: 'Max', org: 'Anthropic', logo: 'logos/anthropic.svg', index: 1361, ciLow: 1333, ciHigh: 1389},
  {rank: 4, model: 'Gemini 4 Neon (xHigh)', shortName: 'Gemini 4 Neon', tier: 'xHigh', org: 'Google', logo: 'logos/google.svg', index: 1318, ciLow: 1300, ciHigh: 1337},
  {rank: 5, model: 'Gemini 4 Carbon (High)', shortName: 'Gemini 4 Carbon', tier: 'High', org: 'Google', logo: 'logos/google.svg', index: 1309, ciLow: 1300, ciHigh: 1317},
  {rank: 6, model: 'Claude Opus 5.5 (High)', shortName: 'Claude Opus 5.5', tier: 'High', org: 'Anthropic', logo: 'logos/anthropic.svg', index: 1283, ciLow: 1268, ciHigh: 1298},
  {rank: 7, model: 'Claude Fable 5.1 (Max)', shortName: 'Claude Fable 5.1', tier: 'Max', org: 'Anthropic', logo: 'logos/anthropic.svg', index: 1278, ciLow: 1247, ciHigh: 1309},
  {rank: 8, model: 'Claude Sonnet 5.5 (Max)', shortName: 'Claude Sonnet 5.5', tier: 'Max', org: 'Anthropic', logo: 'logos/anthropic.svg', index: 1276, ciLow: 1236, ciHigh: 1317},
  {rank: 9, model: 'Gemini 4 Hydrogen (xHigh)', shortName: 'Gemini 4 Hydrogen', tier: 'xHigh', org: 'Google', logo: 'logos/google.svg', index: 1266, ciLow: 1250, ciHigh: 1282},
  {rank: 10, model: 'GPT-6 Astra (Max)', shortName: 'GPT-6 Astra', tier: 'Max', org: 'OpenAI', logo: 'logos/openai.svg', index: 1261, ciLow: 1233, ciHigh: 1289},
  {rank: 11, model: 'GPT-6.1 Terra (Max)', shortName: 'GPT-6.1 Terra', tier: 'Max', org: 'OpenAI', logo: 'logos/openai.svg', index: 1237, ciLow: 1224, ciHigh: 1250},
  {rank: 12, model: 'GPT-6.1 Sol (Max)', shortName: 'GPT-6.1 Sol', tier: 'Max', org: 'OpenAI', logo: 'logos/openai.svg', index: 1236, ciLow: 1222, ciHigh: 1250},
  {rank: 13, model: 'GPT-6.2 Astra (Max)', shortName: 'GPT-6.2 Astra', tier: 'Max', org: 'OpenAI', logo: 'logos/openai.svg', index: 1231, ciLow: 1204, ciHigh: 1259},
  {rank: 14, model: 'Gemini 4 Argon (High)', shortName: 'Gemini 4 Argon', tier: 'High', org: 'Google', logo: 'logos/google.svg', index: 1227, ciLow: 1214, ciHigh: 1240},
  {rank: 15, model: 'DeepSeek-V4.1-Flash-1214', shortName: 'DeepSeek V4.1-Flash', tier: '1214', org: 'DeepSeek', logo: 'logos/deepseek.svg', index: 1218, ciLow: 1198, ciHigh: 1238, isNew: true},
];

export interface BenchmarkItem {
  name: string;
  subtitle: string;
  prev: number;
  minimax: number;
  curr: number;
  delta: string;
  vsMinimax: string;
  maxScale: number;
}

export const BENCHMARKS: BenchmarkItem[] = [
  {name: 'Terminal-Bench 4.1', subtitle: '终端多步代理执行', prev: 39.2, minimax: 56.6, curr: 61.1, delta: '+21.9', vsMinimax: '+4.5', maxScale: 100},
  {name: 'Terminal-Bench Science 0.1', subtitle: '科研计算与脚本代理', prev: 11.3, minimax: 42.9, curr: 46.5, delta: '+35.2', vsMinimax: '+3.6', maxScale: 100},
  {name: 'SWE-sweep', subtitle: '工程级代码仓库修复', prev: 4.9, minimax: 3.9, curr: 13.1, delta: '+8.2 · 2.7×', vsMinimax: '+9.2', maxScale: 22},
  {name: 'OSWorld V2.1', subtitle: '桌面 GUI 自主操作', prev: 74.9, minimax: 80.0, curr: 83.3, delta: '+8.4', vsMinimax: '+3.3', maxScale: 100},
  {name: 'THU-ResearchMath', subtitle: '清华求真科研数学私榜', prev: 42.7, minimax: 44.3, curr: 65.7, delta: '+23.0', vsMinimax: '+21.4', maxScale: 100},
];

export const LANDMARKS = [
  {label: '前代 1017', rank: '#42', score: 1097, logo: 'logos/deepseek.svg', note: '上代基准'},
  {label: 'Kimi K3.1 Pro', rank: '#27', score: 1155, logo: 'logos/moonshot.svg', note: '已超越'},
  {label: 'GPT-6.2 Sol', rank: '#23', score: 1168, logo: 'logos/openai.svg', note: '已超越'},
  {label: 'MiniMax-M4', rank: '#20', score: 1187, logo: 'logos/minimax.svg', note: '原国模第一'},
  {label: 'DeepSeek-V4.1-Flash-1214', rank: '#15', score: 1218, logo: 'logos/deepseek.svg', note: '新晋国模第一'},
];

export const FONT_SANS =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", Roboto, sans-serif';
export const FONT_SERIF =
  'Georgia, "Times New Roman", "Noto Serif SC", "Songti SC", serif';
