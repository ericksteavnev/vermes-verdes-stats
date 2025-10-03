'use client';
import { playoffsAllTime } from "@/data/playoffs_alltime";
import { groupsAllTime, GroupAllRow } from "@/data/groups_alltime";
import { Award } from "lucide-react";
import { editions, buildStatsByPlayer } from "@/data/editions";
import { allTime } from '@/data/vermes';
import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUp, ArrowDown, Search, Trophy, Users, Calendar, Medal } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, Legend } from "recharts";

// ========================
// MOCK DATA (swap later)
// ========================
const mockData = {
  editions: [
    { id: "e1", name: "Edição 1", year: 2017, champion: "Erick", mvp: "Erick" },
    { id: "e2", name: "Edição 2", year: 2017, champion: "Victor", mvp: "Victor" },
    { id: "e3", name: "Edição 3", year: 2018, champion: "Vinicius", mvp: null },
    { id: "e4", name: "Edição 4", year: 2019, champion: "Victor", mvp: "Erick" },
    { id: "e5", name: "Edição 5", year: 2020, champion: "Victor", mvp: "Victor" },
    { id: "e6", name: "Edição 6", year: 2021, champion: "Victor", mvp: "Victor" },
    { id: "e7", name: "Edição 7", year: 2023, champion: "Fernando", mvp: "Fernando" },
  ],
  players: [
    {
      id: "p1",
      name: "Erick",
      club: "Bayern de Munique",
      photo: "https://i.pravatar.cc/150?img=15",
      statsByEdition: [
        { editionId: "e1", position: 2, goalsFor: 25, goalsAgainst: 18, playoffs: true },
        { editionId: "e2", position: 3, goalsFor: 20, goalsAgainst: 19, playoffs: true },
        { editionId: "e3", position: 1, goalsFor: 28, goalsAgainst: 15, playoffs: true },
        { editionId: "e4", position: 1, goalsFor: 31, goalsAgainst: 12, playoffs: true },
        { editionId: "e5", position: 2, goalsFor: 26, goalsAgainst: 17, playoffs: true },
        { editionId: "e6", position: 3, goalsFor: 19, goalsAgainst: 14, playoffs: true },
        { editionId: "e7", position: 2, goalsFor: 24, goalsAgainst: 16, playoffs: true },
      ],
      accolades: { mvps: 1 },
    },
    {
      id: "p2",
      name: "Victor",
      club: "Barcelona",
      photo: "https://i.pravatar.cc/150?img=52",
      statsByEdition: [
        { editionId: "e1", position: 1, goalsFor: 27, goalsAgainst: 21, playoffs: true },
        { editionId: "e2", position: 1, goalsFor: 30, goalsAgainst: 16, playoffs: true },
        { editionId: "e3", position: 2, goalsFor: 24, goalsAgainst: 18, playoffs: true },
        { editionId: "e4", position: 3, goalsFor: 18, goalsAgainst: 22, playoffs: true },
        { editionId: "e5", position: 1, goalsFor: 29, goalsAgainst: 13, playoffs: true },
        { editionId: "e6", position: 2, goalsFor: 25, goalsAgainst: 20, playoffs: true },
        { editionId: "e7", position: 1, goalsFor: 32, goalsAgainst: 19, playoffs: true },
      ],
      accolades: { mvps: 0 },
    },
    {
      id: "p3",
      name: "Gabriel",
      club: "Liverpool",
      photo: "https://i.pravatar.cc/150?img=5",
      statsByEdition: [
        { editionId: "e1", position: 3, goalsFor: 18, goalsAgainst: 25, playoffs: true },
        { editionId: "e2", position: 2, goalsFor: 23, goalsAgainst: 20, playoffs: true },
        { editionId: "e3", position: 3, goalsFor: 17, goalsAgainst: 26, playoffs: true },
        { editionId: "e4", position: 2, goalsFor: 26, goalsAgainst: 24, playoffs: true },
        { editionId: "e5", position: 3, goalsFor: 16, goalsAgainst: 27, playoffs: true },
        { editionId: "e6", position: 1, goalsFor: 27, goalsAgainst: 18, playoffs: true },
        { editionId: "e7", position: 3, goalsFor: 19, goalsAgainst: 23, playoffs: true },
      ],
      accolades: { mvps: 0 },
    },
  ],
};

// ========================
// UTILS
// ========================
const getEditionById = (id) => mockData.editions.find((e) => e.id === id);

function computeAggregates(players) {
  return players.map((p) => {
    const played = p.statsByEdition.length;
    const goalsFor = p.statsByEdition.reduce((s, r) => s + r.goalsFor, 0);
    const goalsAgainst = p.statsByEdition.reduce((s, r) => s + r.goalsAgainst, 0);
    const titles = p.statsByEdition.filter((r) => getEditionById(r.editionId)?.champion === p.name).length;
    const podiums = p.statsByEdition.filter((r) => [1, 2, 3].includes(r.position)).length;
    const bestPos = Math.min(...p.statsByEdition.map((r) => r.position));
    const avgPos = (p.statsByEdition.reduce((s, r) => s + r.position, 0) / played).toFixed(2);
    const lastTwo = p.statsByEdition.slice(-2).map((r) => r.position);
    const trend = lastTwo.length === 2 ? (lastTwo[1] < lastTwo[0] ? "up" : lastTwo[1] > lastTwo[0] ? "down" : "flat") : "flat";
    return { ...p, agg: { played, goalsFor, goalsAgainst, titles, podiums, bestPos, avgPos, mvps: p.accolades?.mvps || 0, trend } };
  });
}

function hallOfFame(editions, players) {
  const champions = editions.reduce((map, e) => {
    map[e.champion] = (map[e.champion] || 0) + 1;
    return map;
  }, {});
  const mvpCount = editions.reduce((map, e) => {
    if (e.mvp) map[e.mvp] = (map[e.mvp] || 0) + 1;
    return map;
  }, {});
  return Object.values(players).map((p) => ({
    name: p.name,
    titles: champions[p.name] || 0,
    mvps: mvpCount[p.name] || p.accolades?.mvps || 0,
    goals: p.statsByEdition.reduce((s, r) => s + r.goalsFor, 0),
    goalDiff: p.statsByEdition.reduce((s, r) => s + (r.goalsFor - r.goalsAgainst), 0),
  })).sort((a, b) => b.titles - a.titles || b.mvps - a.mvps || b.goalDiff - a.goalDiff);
}

// ========================
// COMPONENTS
// ========================
function Header({ editionFilter, setEditionFilter }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-3xl font-bold">Vermes Verdes — Stats Hub</h1>
        <p className="text-muted-foreground">Todas as edições, Hall da Fama e perfis interativos dos jogadores.</p>
      </div>
      <div className="flex items-center gap-3">
        <Select value={editionFilter} onValueChange={setEditionFilter}>
          <SelectTrigger className="w-[220px]">
            <SelectValue placeholder="Filtrar por edição" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as edições</SelectItem>
            {mockData.editions.map((e) => (
              <SelectItem key={e.id} value={e.id}>{e.name} ({e.year})</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm" className="gap-2"><Calendar className="h-4 w-4"/> Calendário</Button>
      </div>
    </div>
  );
}

function Overview() {
  const totalEdicoes = 7; // ajuste se necessário
  const totalGols = allTime.players.reduce((s, p) => s + p.gf, 0);
  const totalJogadores = allTime.players.length;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader><CardTitle>Total de Edições</CardTitle></CardHeader>
        <CardContent className="text-3xl font-bold">{totalEdicoes}</CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Jogadores no All-Time</CardTitle></CardHeader>
        <CardContent className="text-3xl font-bold">{totalJogadores}</CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Gols somados</CardTitle></CardHeader>
        <CardContent className="text-3xl font-bold">{totalGols}</CardContent>
      </Card>
    </div>
  );
}


function EditionsView() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {editions.map((e) => {
        const championName =
          e.champion ??
          e.players.find(
            (p: any) =>
              p.position === 1 ||
              (p.playoffResult || "").toLowerCase().includes("campe")
          )?.name ??
          "—";

        const mvpName = e.mvp || "não registrado";

        return (
          <Card key={e.id} className="hover:shadow-md transition">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">
                {e.name} • {e.year}
              </CardTitle>

              {/* CAMPEÃO — maior e com cor primária */}
              <div className="mt-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground shadow-sm">
                  <Trophy className="h-4 w-4" />
                  <span>Campeão:</span>
                  <span className="font-bold">{championName}</span>
                </span>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              {/* MVP — menor e dourado */}
              <div className="mt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-yellow-300 to-amber-500 px-2.5 py-0.5 text-[11px] font-semibold text-black">
                  <Award className="h-3.5 w-3.5" />
                  <span>MVP:</span>
                  <span>{mvpName}</span>
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function PlayersGrid({ playersAgg, onSelect }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => playersAgg.filter(p => p.name.toLowerCase().includes(query.toLowerCase())), [playersAgg, query]);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar jogador" className="pl-8" value={query} onChange={(e)=>setQuery(e.target.value)} />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((p) => (
          <Card key={p.id} onClick={()=>onSelect(p)} className="cursor-pointer hover:shadow-md transition">
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={p.photo} alt={p.name} />
                <AvatarFallback>{p.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <CardTitle className="text-lg">{p.name}</CardTitle>
                <div className="text-xs text-muted-foreground">{p.club}</div>
              </div>
              <div>
                {p.agg.trend === "up" ? <ArrowUp className="h-4 w-4"/> : p.agg.trend === "down" ? <ArrowDown className="h-4 w-4"/> : <span className="text-xs">=</span>}
              </div>
            </CardHeader>
            <CardContent className="text-sm grid grid-cols-2 gap-2">
              <Stat label="Títulos" value={p.agg.titles} />
              <Stat label="% Vitória" value={`${p.agg.winPct}%`} />
              <Stat label="Gols" value={p.agg.goalsFor} />
              <Stat label="GC" value={p.agg.goalsAgainst} />
              <Stat label="Jogos" value={p.agg.played} />
            </CardContent>

          </Card>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="p-2 rounded-lg bg-muted">
      <div className="text-[11px] uppercase tracking-wide opacity-70">{label}</div>
      <div className="text-base font-semibold">{value}</div>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl border p-3 text-center">
      <div className="text-[10px] uppercase tracking-wide opacity-60">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}

function PlayerModal({
  open,
  onOpenChange,
  player,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  player: any;
}) {
  const at = useMemo(() => {
    if (!player) return null;
    return allTime.players.find((p) => p.name === player.name) || null;
  }, [player]);

  if (!player) return null;

  const titles = allTime.playoffs.titles.find((t) => t.name === player.name)?.titles ?? 0;
  const finals = allTime.playoffs.finals.find((f) => f.name === player.name)?.finals ?? 0;

  const wins = at?.wins ?? 0;
  const losses = at?.losses ?? 0;
  const games = wins + losses;
  const gf = at?.gf ?? 0;
  const ga = at?.ga ?? 0;
  const saldo = gf - ga;
  const winPct = games ? Math.round((wins / games) * 100) : 0;

  // gráficos simples (all-time)
  const chartResults = [{ name: "Resultados", Vitórias: wins, Derrotas: losses }];
  const chartGoals = [{ name: "Gols", Feitos: gf, Sofridos: ga }];

  // quando tivermos dados por edição, essa tabela usa player.statsByEdition
  const hasByEdition = Array.isArray(player?.statsByEdition) && player.statsByEdition.length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={player.photo} />
              <AvatarFallback>{player.name?.[0]}</AvatarFallback>
            </Avatar>
            <span className="font-semibold">{player.name}</span>
            {!!titles && <Badge variant="secondary">{titles}x campeão</Badge>}
            {!!finals && <Badge variant="outline">{finals} finais</Badge>}
          </DialogTitle>
        </DialogHeader>

        {/* estatísticas resumidas */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          <StatPill label="Jogos" value={games} />
          <StatPill label="Vitórias" value={wins} />
          <StatPill label="Derrotas" value={losses} />
          <StatPill label="% Vitória" value={`${winPct}%`} />
          <StatPill label="Gols (GF)" value={gf} />
          <StatPill label="Gols (GA)" value={ga} />
        </div>

        {/* gráficos */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Vitórias x Derrotas</CardTitle></CardHeader>
            <CardContent className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartResults}>
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Vitórias" />
                  <Bar dataKey="Derrotas" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Gols Feitos x Sofridos</CardTitle></CardHeader>
            <CardContent className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartGoals}>
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Feitos" />
                  <Bar dataKey="Sofridos" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* evolução por edição (mostra mensagem enquanto não tem dados) */}
        <Card>
  <CardHeader><CardTitle>Evolução de posição</CardTitle></CardHeader>
  <CardContent className="h-56">
    {player.statsByEdition?.length ? (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={player.statsByEdition.map(r => ({
            edition: r.editionName,
            pos: r.position,
          }))}
        >
          <XAxis dataKey="edition" />
          {/* 1 (campeão) no topo */}
          <YAxis allowDecimals={false} reversed domain={[1, 'dataMax']} />
          <Tooltip
            formatter={(v: number) => [`${v}º`, 'Posição']}
            labelFormatter={(l) => `Edição: ${l}`}
          />
          <Legend />
          <Line type="monotone" dataKey="pos" dot />
        </LineChart>
      </ResponsiveContainer>
    ) : (
      <div className="text-sm opacity-70">
        Sem dados por edição para este jogador.
      </div>
    )}
  </CardContent>
</Card>
      </DialogContent>
    </Dialog>
  );
}


function HallOfFameView() {
  const items = allTime.playoffs.titles.map(t => {
    const p = allTime.players.find(x => x.name === t.name);
    return {
      name: t.name,
      titles: t.titles,
      goals: p?.gf ?? 0,
      saldo: (p?.gf ?? 0) - (p?.ga ?? 0),
    };
  }).sort((a,b) => b.titles - a.titles || b.saldo - a.saldo);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((h, idx) => (
        <Card key={h.name} className="hover:shadow-md transition">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{idx + 1}. {h.name}</span>
              <Badge variant="secondary">{h.titles}x campeão</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <div className="text-[11px] uppercase opacity-70">Gols</div>
              <div className="font-semibold">{h.goals}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase opacity-70">Saldo</div>
              <div className="font-semibold">{h.saldo}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function StatsHub() {
  const [editionFilter, setEditionFilter] = useState("all");
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const statsByPlayer = useMemo(() => buildStatsByPlayer(editions), []);
  const getEditionRow = (name: string, editionId: string) =>
  (statsByPlayer[name] || []).find((r) => r.editionId === editionId);

// ALL-TIME -> monta a lista que a grade de jogadores usa
const PHOTO: Record<string, string> = {
  Erick: "/players/erick.jpg",
  Victor: "/players/victor.jpg",
  Gabriel: "/players/gabriel.jpg",
  Fernando: "/players/fernando.jpg",
  Pinna: "/players/pinna.jpg",
  Vinicius: "/players/vinicius.jpg",
  "João": "/players/joao.jpg",
  Jefferson: "/players/jefferson.jpg",
  Gerson: "/players/gerson.jpg",
  Douglas: "/players/douglas.jpg",
  Wendel: "/players/wendel.jpg",
  Vini: "/players/vini.jpg",
  Biel: "/players/biel.jpg",
  Alexandre: "/players/alexandre.jpg",
  Marcelo: "/players/marcelo.jpg",
  Joan: "/players/joan.jpg",
};

const playersAggAll = useMemo(() => {
  return allTime.players.map((p, i) => {
    const titles =
      allTime.playoffs.titles.find(t => t.name === p.name)?.titles ?? 0;

    return {
      id: `p_${i}`,
      name: p.name,
      club: "",     // preenche depois se quiser
      photo: PHOTO[p.name] ?? "/players/default.png",
      statsByEdition: statsByPlayer[p.name] ?? [],     // vamos ligar depois
      accolades: { mvps: 0 },
      agg: {
        played: p.wins + p.losses,
        goalsFor: p.gf,
        goalsAgainst: p.ga,
        titles,
        podiums: 0,
        bestPos: 0,
        avgPos: "–",
        mvps: 0,
        trend: "flat",
        winPct: (p.wins + p.losses) ? Math.round((p.wins / (p.wins + p.losses)) * 100) : 0,
      },
    };
  });
}, []);

// por enquanto, quando filtrar por edição, ainda devolvemos a all-time
const playersAgg = useMemo(() => {
  if (editionFilter === "all") return playersAggAll;

  return playersAggAll.map((p: any) => {
    const row = getEditionRow(p.name, editionFilter);
    if (!row) return p; // se não participou da edição, mantém all-time

    return {
      ...p,
      statsByEdition: statsByPlayer[p.name] ?? [],
      agg: {
        ...p.agg,
        goalsFor: row.gf,
        goalsAgainst: row.ga,
        bestPos: row.position,
      },
    };
  });
}, [editionFilter, playersAggAll, statsByPlayer]);

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-6">
      <Header editionFilter={editionFilter} setEditionFilter={setEditionFilter} />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="editions">Edições</TabsTrigger>
          <TabsTrigger value="players">Jogadores</TabsTrigger>
          <TabsTrigger value="hof">Hall da Fama</TabsTrigger>
          <TabsTrigger value="alltime">All-Time</TabsTrigger>
          <TabsTrigger value="groups">Fase de Grupos</TabsTrigger>
          <TabsTrigger value="playoffs">Playoffs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Overview />
        </TabsContent>

        <TabsContent value="editions">
          <EditionsView />
        </TabsContent>

        <TabsContent value="players">
          <PlayersGrid playersAgg={playersAgg} onSelect={setSelectedPlayer} />
        </TabsContent>

        <TabsContent value="hof">
          <HallOfFameView players={mockData.players} />
        </TabsContent>

        <TabsContent value="alltime">
         <AllTimeView />
        </TabsContent>

        <TabsContent value="groups">
        <GroupStageView />
        </TabsContent>

        <TabsContent value="playoffs">
          <PlayoffsStatsView />
        </TabsContent>
      </Tabs>

      <PlayerModal open={!!selectedPlayer} onOpenChange={() => setSelectedPlayer(null)} player={selectedPlayer} />
    </div>
  );

  function AllTimeView() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardHeader><CardTitle>Melhor Ataque</CardTitle></CardHeader>
          <CardContent className="text-sm"><b>{allTime.records.melhorAtaque.player}</b> — {allTime.records.melhorAtaque.value} gols</CardContent>
        </Card>
        <Card><CardHeader><CardTitle>Melhor Defesa</CardTitle></CardHeader>
          <CardContent className="text-sm"><b>{allTime.records.melhorDefesa.player}</b> — {allTime.records.melhorDefesa.value} gols sofridos</CardContent>
        </Card>
        <Card><CardHeader><CardTitle>Maior Campeão</CardTitle></CardHeader>
          <CardContent className="text-sm"><b>{allTime.records.maiorCampeao.player}</b> — {allTime.records.maiorCampeao.value} títulos</CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Gols (Feitos x Sofridos)</CardTitle></CardHeader>
          <CardContent>
            <Table><TableHeader><TableRow>
              <TableHead>Jogador</TableHead><TableHead>GF</TableHead><TableHead>GA</TableHead><TableHead>Saldo</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {allTime.players.map(p=>(
                <TableRow key={p.name}>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.gf}</TableCell>
                  <TableCell>{p.ga}</TableCell>
                  <TableCell>{p.gf - p.ga}</TableCell>
                </TableRow>
              ))}
            </TableBody></Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Resultados (Vitórias x Derrotas)</CardTitle></CardHeader>
          <CardContent>
            <Table><TableHeader><TableRow>
              <TableHead>Jogador</TableHead><TableHead>Vitórias</TableHead><TableHead>Derrotas</TableHead><TableHead>% Vitória</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {allTime.players.map(p=>{
                const tot = p.wins + p.losses;
                const pct = tot ? ((p.wins/tot)*100).toFixed(1)+'%' : '-';
                return (
                  <TableRow key={p.name}>
                    <TableCell>{p.name}</TableCell>
                    <TableCell>{p.wins}</TableCell>
                    <TableCell>{p.losses}</TableCell>
                    <TableCell>{pct}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody></Table>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Playoffs — Finais x Títulos</CardTitle></CardHeader>
        <CardContent>
          <Table><TableHeader><TableRow>
            <TableHead>Jogador</TableHead><TableHead>Finais</TableHead><TableHead>Títulos</TableHead>
          </TableRow></TableHeader>
          <TableBody>
  {allTime.playoffs.finals
    .map(f => ({
      name: f.name,
      finals: f.finals,
      titles: allTime.playoffs.titles.find(x => x.name === f.name)?.titles ?? 0,
    }))
    .filter(r => (r.finals ?? 0) > 0 || (r.titles ?? 0) > 0)           // remove zerados
    .sort((a, b) => (b.titles ?? 0) - (a.titles ?? 0) ||               // ordena por títulos
                    (b.finals ?? 0) - (a.finals ?? 0) ||               // depois por finais
                    a.name.localeCompare(b.name))                      // desempate alfabético
    .map(r => (
      <TableRow key={r.name}>
        <TableCell>{r.name}</TableCell>
        <TableCell>{r.finals}</TableCell>
        <TableCell>{r.titles}</TableCell>
      </TableRow>
    ))}
          </TableBody></Table>
        </CardContent>
      </Card>
    </div>
  );
}
type Row = typeof groupsAllTime[number];

function GroupStageView() {
  const [sel, setSel] = React.useState<Row | null>(null);

  const rows = React.useMemo(
    () =>
      groupsAllTime.map(r => ({
        ...r,
        saldo: r.gf - r.ga,
        plusMinus: r.ga > 0 ? (r.gf - r.ga) / r.ga : 0,
      })),
    []
  );

  const ordered = React.useMemo(
    () =>
      [...rows].sort(
        (a, b) =>
          b.pontos - a.pontos ||
          b.v - a.v ||
          b.saldo - a.saldo ||
          a.name.localeCompare(b.name)
      ),
    [rows]
  );

  const fmtPct = (n: number) => (n * 100).toFixed(2) + "%";

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader><CardTitle>Fase de Grupos — Estatísticas Gerais</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Jogador</TableHead>
                <TableHead className="text-right">Jogos</TableHead>
                <TableHead className="text-right">Pontos</TableHead>
                <TableHead className="text-right">V</TableHead>
                <TableHead className="text-right">E</TableHead>
                <TableHead className="text-right">D</TableHead>
                <TableHead className="text-right">GF</TableHead>
                <TableHead className="text-right">GA</TableHead>
                <TableHead className="text-right">Saldo</TableHead>
                <TableHead className="text-right">Plus Minus</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ordered.map(r => (
                <TableRow key={r.name} className="cursor-pointer" onClick={() => setSel(r)}>
                  <TableCell>{r.name}</TableCell>
                  <TableCell className="text-right">{r.jogos}</TableCell>
                  <TableCell className="text-right">{r.pontos}</TableCell>
                  <TableCell className="text-right">{r.v}</TableCell>
                  <TableCell className="text-right">{r.e}</TableCell>
                  <TableCell className="text-right">{r.d}</TableCell>
                  <TableCell className="text-right">{r.gf}</TableCell>
                  <TableCell className="text-right">{r.ga}</TableCell>
                  <TableCell className="text-right">{r.saldo}</TableCell>
                  <TableCell
  className={`text-right font-semibold ${
    r.plusMinus > 0
      ? "text-emerald-600"
      : r.plusMinus < 0
      ? "text-red-600"
      : "text-muted-foreground"
  }`}
>
  {fmtPct(r.plusMinus)}
</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!sel} onOpenChange={() => setSel(null)}>
        {sel && (
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>{sel.name} — Detalhes (Fase de Grupos)</DialogTitle>
            </DialogHeader>

            <div className="grid gap-3">
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Melhor campanha</div>
                  <div className="text-sm font-semibold">{sel.best}</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Pior campanha</div>
                  <div className="text-sm font-semibold">{sel.worst}</div>
                </Card>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Maior vitória</div>
                  <div className="text-sm font-semibold">{sel.biggestWin ?? "—"}</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Pior derrota</div>
                  <div className="text-sm font-semibold">{sel.worstLoss ?? "—"}</div>
                </Card>
              </div>

              <Card className="p-3">
                <div className="text-xs text-muted-foreground">Líder do grupo</div>
                <div className="text-sm font-semibold">{sel.leaderTimes ?? 0} vez(es)</div>
              </Card>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
function PlayoffsStatsView() {
  const rows = React.useMemo(() => playoffsAllTime, []);
  const [sel, setSel] = React.useState<typeof rows[number] | null>(null);

  const badgePlayoff = (label?: string) => {
    const base = "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold";
    switch (label) {
      case "Campeão":    return <span className={`${base} bg-gradient-to-b from-yellow-300 to-amber-500 text-black`}>Campeão</span>;
      case "Vice":       return <span className={`${base} bg-gradient-to-b from-zinc-200 to-zinc-400 text-zinc-900`}>Vice</span>;
      case "3º lugar":   return <span className={`${base} bg-gradient-to-b from-amber-300 to-orange-600 text-amber-950`}>3º lugar</span>;
      case "Semi":       return <span className={`${base} bg-gradient-to-b from-orange-200 to-amber-300 text-amber-900`}>Semi</span>;
      case "Quartas":    return <span className={`${base} bg-gradient-to-b from-sky-200 to-sky-300 text-sky-900`}>Quartas</span>;
      case "Fase de Grupos": return <span className={`${base} bg-muted text-muted-foreground`}>Fase de Grupos</span>;
      default:           return <span className={`${base} bg-muted text-muted-foreground`}>—</span>;
    }
  };

  return (
    <div className="grid gap-4">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Aparições em Playoffs, Finais e Títulos</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Jogador</TableHead>
                <TableHead className="text-right">Aparições</TableHead>
                <TableHead className="text-right">Finais</TableHead>
                <TableHead className="text-right">Títulos</TableHead>
                <TableHead className="text-right">Melhor campanha</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r, idx) => (
                <TableRow
                  key={r.name}
                  onClick={() => setSel(r)}
                  className={`cursor-pointer hover:bg-muted/50 ${idx < 3 ? "border-l-4 border-l-emerald-500/70" : ""}`}
                >
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell className="text-right">{r.apps}</TableCell>
                  <TableCell className="text-right">{r.finals}</TableCell>
                  <TableCell className="text-right">{r.titles}</TableCell>
                  <TableCell className="text-right">{badgePlayoff(r.best)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* MODAL DE DETALHES */}
      <Dialog open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
        <DialogContent className="sm:max-w-xl">
          {sel && (
            <>
              <DialogHeader>
                <DialogTitle>{sel.name} — Playoffs</DialogTitle>
              </DialogHeader>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg border py-2">
                  <div className="text-xs text-muted-foreground">Vitórias</div>
                  <div className="font-semibold">{sel.w ?? "—"}</div>
                </div>
                <div className="rounded-lg border py-2">
                  <div className="text-xs text-muted-foreground">Empates</div>
                  <div className="font-semibold">{sel.d ?? "—"}</div>
                </div>
                <div className="rounded-lg border py-2">
                  <div className="text-xs text-muted-foreground">Derrotas</div>
                  <div className="font-semibold">{sel.l ?? "—"}</div>
                </div>
                <div className="rounded-lg border py-2">
                  <div className="text-xs text-muted-foreground">Gols pró</div>
                  <div className="font-semibold">{sel.gf ?? "—"}</div>
                </div>
                <div className="rounded-lg border py-2">
                  <div className="text-xs text-muted-foreground">Gols contra</div>
                  <div className="font-semibold">{sel.ga ?? "—"}</div>
                </div>
                <div className="rounded-lg border py-2">
                  <div className="text-xs text-muted-foreground">Saldo</div>
                  <div className="font-semibold">
                    {sel.gf != null && sel.ga != null ? sel.gf - sel.ga : "—"}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="rounded-xl border p-3">
                  <div className="text-xs text-muted-foreground">Maior vitória</div>
                  <div className="text-base font-semibold">
                    {sel.biggestWin ? `${sel.biggestWin.score} vs ${sel.biggestWin.vs}` : "—"}
                  </div>
                </div>
                <div className="rounded-xl border p-3">
                  <div className="text-xs text-muted-foreground">Pior derrota</div>
                  <div className="text-base font-semibold">
                    {sel.worstDefeat ? `${sel.worstDefeat.score} vs ${sel.worstDefeat.vs}` : "—"}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

  return (
    <div className="grid gap-4">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Aparições em Playoffs, Finais e Títulos</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Jogador</TableHead>
                <TableHead className="text-right">Aparições</TableHead>
                <TableHead className="text-right">Finais</TableHead>
                <TableHead className="text-right">Títulos</TableHead>
                <TableHead className="text-right">Melhor campanha</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r, idx) => (
                <TableRow key={r.name} className={idx < 3 ? "border-l-4 border-l-emerald-500/70" : undefined}>
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell className="text-right">{r.apps}</TableCell>
                  <TableCell className="text-right">{r.finals}</TableCell>
                  <TableCell className="text-right">{r.titles}</TableCell>
                  <TableCell className="text-right">{badgePlayoff(r.best)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


