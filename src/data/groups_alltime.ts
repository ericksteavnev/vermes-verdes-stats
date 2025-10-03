// src/data/groups_alltime.ts

export type GroupAllRow = {
  name: string;
  jogos: number;
  pontos: number;
  v: number;
  e: number;
  d: number;
  gf: number;
  ga: number;
  // extras
  best: string;        // melhor campanha (ex.: "1º LUGAR")
  worst: string;       // pior campanha (ex.: "5º LUGAR" ou "X")
  biggestWin?: string; // ex.: "8x0 vs Gerson"
  worstLoss?: string;  // ex.: "6x1 Vinicius"
  leaderTimes?: number; // vezes líder do grupo
};

export const groupsAllTime: GroupAllRow[] = [
  // ——— Top da tabela ———
  {
    name: "Erick",
    jogos: 44, pontos: 100, v: 31, e: 7, d: 5, gf: 140, ga: 58,
    best: "1º LUGAR", worst: "2º LUGAR",
    biggestWin: "8x0 vs Gerson", worstLoss: "6x1 Vinicius", leaderTimes: 4,
  },
  {
    name: "Victor",
    jogos: 44, pontos: 100, v: 31, e: 7, d: 5, gf: 104, ga: 36,
    best: "1º LUGAR", worst: "3º LUGAR",
    biggestWin: "6x1 vs Vini", worstLoss: "3x1 Gabriel", leaderTimes: 4,
  },
  {
    name: "Gabriel",
    jogos: 44, pontos: 59, v: 18, e: 5, d: 20, gf: 98, ga: 87,
    best: "1º LUGAR", worst: "4º LUGAR",
    biggestWin: "8x0 Jefferson", worstLoss: "6x1 Fernando", leaderTimes: 1,
  },
  {
    name: "Fernando",
    jogos: 16, pontos: 48, v: 16, e: 0, d: 0, gf: 69, ga: 10,
    best: "1º LUGAR", worst: "-",
    biggestWin: "9x0 Jefferson", worstLoss: "3x2 Victor", leaderTimes: 2,
  },
  {
    name: "Pinna",
    jogos: 40, pontos: 48, v: 14, e: 6, d: 19, gf: 58, ga: 71,
    best: "2º LUGAR", worst: "6º LUGAR *",
    biggestWin: "5x0 Jefferson", worstLoss: "5x2 Gabriel",
  },
  {
    name: "Vinicius",
    jogos: 24, pontos: 40, v: 12, e: 4, d: 9, gf: 51, ga: 45,
    best: "1º LUGAR", worst: "5º LUGAR",
    biggestWin: "7x2 Alexandre", worstLoss: "4x2 Erick", leaderTimes: 1,
  },
  {
    name: "João",
    jogos: 38, pontos: 34, v: 9, e: 7, d: 22, gf: 48, ga: 73,
    best: "2º LUGAR", worst: "4º LUGAR",
    biggestWin: "4x1 Marcelo", worstLoss: "4x0 Erick",
  },
  {
    name: "Jefferson",
    jogos: 38, pontos: 33, v: 10, e: 3, d: 25, gf: 35, ga: 92,
    best: "1º LUGAR", worst: "5º LUGAR",
    biggestWin: "4x0 Gerson", worstLoss: "6x2 Vini", leaderTimes: 1,
  },
  {
    name: "Wendel",
    jogos: 8, pontos: 19, v: 6, e: 1, d: 1, gf: 17, ga: 6,
    best: "2º LUGAR", worst: "X",
    biggestWin: "4x1 João", worstLoss: "2x1 Victor",
  },
  {
    name: "Gerson",
    jogos: 22, pontos: 15, v: 5, e: 0, d: 17, gf: 20, ga: 69,
    best: "5º LUGAR", worst: "5º LUGAR",
    biggestWin: "1x0 Douglas", worstLoss: "8x0 Erick",
  },
  {
    name: "Douglas",
    jogos: 22, pontos: 14, v: 4, e: 2, d: 16, gf: 23, ga: 62,
    best: "5º LUGAR", worst: "7º LUGAR *",
    biggestWin: "3x2 João", worstLoss: "7x1 Gabriel",
  },
  {
    name: "Vini",
    jogos: 6, pontos: 12, v: 4, e: 0, d: 2, gf: 13, ga: 14,
    best: "2º LUGAR", worst: "X",
    biggestWin: "6x2 Jefferson", worstLoss: "6x1 Victor",
  },
  {
    name: "Biel",
    jogos: 4, pontos: 3, v: 1, e: 0, d: 3, gf: 8, ga: 9,
    best: "3º LUGAR", worst: "X",
    biggestWin: "3x1 Erick", worstLoss: "3x2 Erick",
  },
  {
    name: "Marcelo",
    jogos: 8, pontos: 3, v: 0, e: 3, d: 5, gf: 5, ga: 15,
    best: "5º LUGAR", worst: "X",
    biggestWin: "-", worstLoss: "4x1 João",
  },
  {
    name: "Alexandre",
    jogos: 8, pontos: 2, v: 0, e: 2, d: 6, gf: 6, ga: 25,
    best: "5º LUGAR", worst: "X",
    biggestWin: "-", worstLoss: "8x2 Erick",
  },
  {
    name: "Joan",
    jogos: 6, pontos: 0, v: 0, e: 0, d: 6, gf: 0, ga: 18,
    best: "4º LUGAR", worst: "X",
    biggestWin: "-", worstLoss: "4x2 Victor",
  },
];
