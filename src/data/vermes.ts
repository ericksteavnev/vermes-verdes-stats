// src/data/vermes.ts
export type PlayerAllTime = {
  name: string; gf: number; ga: number; wins: number; losses: number;
};

export const allTime = {
  records: {
    melhorAtaque: { player: "Erick", value: 217 },
    melhorDefesa: { player: "Fernando", value: 25 },
    maiorGoleada: { fixture: "Fernando x Jefferson", value: "9x0" },
    maisPlayoffs: { player: "Erick", value: 7 },
    maisFinais: { players: ["Erick", "Victor"], value: 5 },
    liderPontos: { players: ["Erick", "Victor"], value: 100 },
    maiorVitoriaPlayoffs: { fixture: "Erick x Gerson", value: "13x4" },
    maiorCampeao: { player: "Victor", value: 4 },
  },
  players: <PlayerAllTime[]>[
    { name: "Erick",     gf: 217, ga: 104, wins: 51, losses: 13 },
    { name: "Victor",    gf: 151, ga:  64, wins: 45, losses: 12 },
    { name: "Gabriel",   gf: 107, ga: 115, wins: 23, losses: 27 },
    { name: "Fernando",  gf: 101, ga:  25, wins: 23, losses:  1 },
    { name: "Pinna",     gf:  69, ga:  86, wins: 15, losses: 24 },
    { name: "Vinicius",  gf:  67, ga:  57, wins: 15, losses: 12 },
    { name: "João",      gf:  57, ga:  94, wins: 10, losses: 27 },
    { name: "Jefferson", gf:  43, ga: 127, wins: 10, losses: 32 },
    { name: "Gerson",    gf:  34, ga:  81, wins:  8, losses: 20 },
    { name: "Douglas",   gf:  32, ga:  85, wins:  5, losses: 22 },
    { name: "Wendel",    gf:  19, ga:   9, wins:  7, losses:  2 },
    { name: "Vini",      gf:  18, ga:  27, wins:  4, losses:  5 },
    { name: "Biel",      gf:   8, ga:   9, wins:  1, losses:  3 },
    { name: "Alexandre", gf:   6, ga:  25, wins:  0, losses:  6 },
    { name: "Marcelo",   gf:   5, ga:  15, wins:  0, losses:  5 },
    { name: "Joan",      gf:   0, ga:  14, wins:  0, losses:  5 },
  ],
  playoffs: {
    finals: [
      { name: "Victor", finals: 5 },
      { name: "Erick", finals: 5 },
      { name: "Fernando", finals: 2 },
      { name: "Vinicius", finals: 1 },
      { name: "Jefferson", finals: 1 },
      { name: "João", finals: 0 },
    ],
    titles: [
      { name: "Victor", titles: 4 },
      { name: "Erick", titles: 1 },
      { name: "Fernando", titles: 1 },
      { name: "Vinicius", titles: 1 },
    ],
  },
} as const;
