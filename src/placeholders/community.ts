export type RankingEntry = {
  pos: number;
  name: string;
  pts: number;
  wins: number;
  num: number;
};

export type Poll = {
  title: string;
  options: Array<{
    label: string;
    pct: number;
  }>;
};

export type SupportGoal = {
  title: string;
  desc: string;
  current: number;
  total: number;
};

export const ranking: RankingEntry[] = [];
export const polls: Poll[] = [];
export const supportGoals: SupportGoal[] = [];
