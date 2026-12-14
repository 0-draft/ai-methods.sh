// Display labels and axis definitions. Shared by pages, client scripts and the map exporter.
import type {
  ARTIFACTS,
  DRIVERS,
  KINDS,
  MATURITY,
  MOVEMENTS,
  NOVELTY,
  PHASES,
  RELATIONS,
  RINGS,
  SCALES,
  VERIFICATION,
  LOG_CHANGES,
} from '../schema';

type L<T extends readonly string[]> = Record<T[number], string>;

export const KIND: L<typeof KINDS> = {
  concept: '傘概念',
  methodology: '方法論',
  practice: '実践',
  toolkit: 'ツールキット',
};
export const KIND_DESC: L<typeof KINDS> = {
  concept: '特定の手順を持たない総称。推奨度は付けない',
  methodology: 'フェーズ・役割・成果物を定義したプロセス',
  practice: '手順は緩いが、名前の付いたやり方',
  toolkit: 'インストールして使う具体的な道具立て',
};

export const DRIVER: L<typeof DRIVERS> = { human: '人間', mixed: '混在', ai: 'AI' };

export const ARTIFACT: L<typeof ARTIFACTS> = {
  requirements: '要件',
  spec: '仕様',
  design: '設計',
  plan: '計画',
  tasks: 'タスク',
  code: 'コード',
  tests: 'テスト',
  context: 'コンテキストファイル',
  'decision-log': '判断記録',
};

export const PHASE: L<typeof PHASES> = {
  requirements: '要件',
  design: '設計',
  implementation: '実装',
  testing: 'テスト',
  review: 'レビュー',
  deploy: 'デプロイ',
  operations: '運用',
};

export const SCALE: L<typeof SCALES> = { solo: '個人', team: 'チーム', enterprise: '大規模組織' };

export const VERIFY: L<typeof VERIFICATION> = {
  'human-review': '人間のレビュー',
  tests: 'テスト',
  'ai-review': 'AI レビュー',
  ci: 'CI',
  'phase-gates': 'フェーズゲート',
};

export const MATURE: L<typeof MATURITY> = {
  emerging: '萌芽',
  growing: '成長中',
  established: '定着',
  declining: '衰退',
};

export const NOVEL: L<typeof NOVELTY> = {
  new: '新しい要素が中心',
  mixed: '新旧の混合',
  rebundle: '既存実践の束ね直し',
};

export const RING: L<typeof RINGS> = { adopt: 'Adopt', trial: 'Trial', assess: 'Assess', hold: 'Hold' };
export const RING_DESC: L<typeof RINGS> = {
  adopt: '条件が合えば迷わず使ってよい',
  trial: '実プロジェクトで試す価値がある。リスクは理解した上で',
  assess: '調べて理解しておく。本番投入はまだ早い',
  hold: '新規採用は勧めない',
};
export const RING_ORDER: Record<(typeof RINGS)[number], number> = { adopt: 0, trial: 1, assess: 2, hold: 3 };

export const MOVE: L<typeof MOVEMENTS> = { new: '新規', in: '内側へ移動', out: '外側へ移動', unchanged: '変更なし' };

export const RELATION: L<typeof RELATIONS> = {
  includes: '包含する',
  'derives-from': '派生元',
  implements: '実装する',
  competes: '競合する',
  complements: '補完する',
};

export const CHANGE: L<typeof LOG_CHANGES> = {
  new: '新規',
  update: '更新',
  release: 'リリース',
  deprecation: '非推奨',
  analysis: '分析',
};

export const AUTONOMY: Record<number, string> = {
  1: '補完 — 人間が書き、AI は候補を出す',
  2: '対話 — 人間が一手ずつ指示し、結果を見て次を決める',
  3: 'タスク委任 — まとまった作業を任せ、毎回結果をレビューする',
  4: 'ゲート付き自律 — 承認ゲートの間は AI が複数ステップを進める',
  5: '無人 — 人間のゲートなしで完了まで進む',
};

/** Axis definitions, shown on /about/ and as tooltips. Mirrors docs/axes.md. */
export const AXES = [
  ['initiation', '誰が開始するか', '作業の起点を人間が作るか、AI が提案・着手するか'],
  ['decision', '誰が決めるか', '方針・成果物を確定させる権限がどちらにあるか'],
  ['gates', '承認ゲート', 'どのフェーズで、誰が、何を承認するか'],
  ['artifacts', '維持される成果物', '使い捨てでなく、リポジトリに残して更新し続けるもの'],
  ['lifecycle', 'ライフサイクル', '要件から運用まで、手法が明示的に扱うフェーズ'],
  ['teamScale', '想定チーム規模', '一次情報が想定している利用者の単位'],
  ['autonomy', '自律性', '1〜5。AI が人間の確認なしに進める幅'],
  ['verification', '検証の仕組み', '品質を担保する仕組みとして手法が定義しているもの'],
  ['origin', '出自', '提唱者・組織・初出時期'],
  ['maturity', '成熟度', '採用の広がりと定義の安定度'],
  ['radar', '推奨度', 'Adopt / Trial / Assess / Hold。編集判断と理由・履歴'],
  ['novelty', '新規性', '本当に新しい要素か、既存実践の看板の付け替えか'],
] as const;

export const UNKNOWN_LABEL = '未確認';
