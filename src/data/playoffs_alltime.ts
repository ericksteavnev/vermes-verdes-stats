// src/data/playoffs_alltime.ts

export type PlayoffAllRow = {
  name: string;
  apps: number;   // aparições em playoffs
  finals: number; // finais
  titles: number; // títulos
  best: "Campeão" | "Vice" | "3º lugar" | "Semi" | "Quartas" | "Fase de Grupos" | "-";

  // NOVOS CAMPOS (para o modal)
  w?: number; d?: number; l?: number;
  gf?: number; ga?: number;
  biggestWin?:  { vs: string; score: string };
  worstDefeat?: { vs: string; score: string };
};

export const playoffsAllTime: PlayoffAllRow[] = [
  { name: "Victor",    apps: 6, finals: 5, titles: 4, best: "Campeão",
    w: 14, d: 6, l: 7, gf: 48, ga: 31,
    biggestWin: { vs: "Vinicius", score: "5x0" },
    worstDefeat: { vs: "Fernando", score: "1x6" }
  },

  { name: "Erick",     apps: 7, finals: 5, titles: 1, best: "Campeão",
    w: 19, d: 3, l: 8, gf: 80, ga: 44,
    biggestWin: { vs: "Gerson", score: "7x2" },
    worstDefeat: { vs: "Vinicius", score: "2x7" }
  },

  { name: "Fernando",  apps: 2, finals: 2, titles: 1, best: "Campeão",
    w: 7, d: 4, l: 1, gf: 32, ga: 15,
    biggestWin: { vs: "Victor", score: "6x1" },
    worstDefeat: { vs: "Victor", score: "2x3" }
  },

  { name: "Vinicius",  apps: 2, finals: 1, titles: 1, best: "Campeão",
    w: 3, d: 1, l: 3, gf: 15, ga: 16,
    biggestWin: { vs: "Erick", score: "7x2" },
    worstDefeat: { vs: "Victor", score: "0x5" }
  },

  { name: "Jefferson", apps: 2, finals: 1, titles: 0, best: "Vice",
    w: 1, d: 1, l: 8, gf: 11, ga: 31,
    biggestWin: { vs: "João", score: "4x2" },
    worstDefeat: { vs: "Erick", score: "1x4" }
  },

  { name: "Gabriel",   apps: 5, finals: 0, titles: 0, best: "3º lugar",
    w: 5, d: 2, l: 8, gf: 20, ga: 28,
    biggestWin: { vs: "João", score: "5x0" },
    worstDefeat: { vs: "Victor", score: "0x3" }
  },

  { name: "Pinna",     apps: 3, finals: 0, titles: 0, best: "3º lugar",
    w: 2, d: 1, l: 4, gf: 11, ga: 15,
    biggestWin: { vs: "Vini", score: "2x0" },
    worstDefeat: { vs: "Victor", score: "1x4" }
  },

  { name: "João",      apps: 3, finals: 0, titles: 0, best: "3º lugar",
    w: 1, d: 3, l: 5, gf: 10, ga: 22,
    biggestWin: { vs: "Gabriel", score: "3x0" },
    worstDefeat: { vs: "Erick", score: "1x4" }
  },

  { name: "Gerson",    apps: 1, finals: 0, titles: 0, best: "Semi",
    w: 2, d: 0, l: 4, gf: 10, ga: 16,
    biggestWin: { vs: "Gabriel", score: "3x0" },
    worstDefeat: { vs: "Erick", score: "2x7" }
  },

  { name: "Wendel",    apps: 1, finals: 0, titles: 0, best: "3º lugar",
    w: 1, d: 0, l: 1, gf: 2, ga: 3,
    biggestWin: { vs: "Victor", score: "2x1" },
    worstDefeat: { vs: "Erick", score: "0x2" }
  },

  { name: "Douglas",   apps: 2, finals: 0, titles: 0, best: "Quartas",
    w: 0, d: 1, l: 3, gf: 3, ga: 13,
    worstDefeat: { vs: "Erick", score: "4x0" } // confirme se foi playoffs; se não, remova
  },

  { name: "Vini",      apps: 1, finals: 0, titles: 0, best: "Semi",
    w: 0, d: 0, l: 3, gf: 5, ga: 13,
    worstDefeat: { vs: "Erick", score: "2x7" }
  },

  // sem classificação (mantidos)
  { name: "Biel",      apps: 0, finals: 0, titles: 0, best: "-" },
  { name: "Marcelo",   apps: 0, finals: 0, titles: 0, best: "-" },
  { name: "Alexandre", apps: 0, finals: 0, titles: 0, best: "-" },
  { name: "Joan",      apps: 0, finals: 0, titles: 0, best: "-" },
];
