import { createAsync, useParams } from "@solidjs/router";
import { createMemo, createSignal, For, Show } from "solid-js";
import { getUser, getUserRecords } from "@/api";
import { Button } from "@/components/ui/button";

const TIER_COLORS: Record<number, { bg: string; border: string }> = {
  1: { bg: "rgb(220,220,220)", border: "rgb(176,176,176)" },
  2: { bg: "rgb(130,240,240)", border: "rgb(104,192,192)" },
  3: { bg: "rgb(0,162,232)", border: "rgb(0,130,186)" },
  4: { bg: "rgb(181,230,29)", border: "rgb(145,184,23)" },
  5: { bg: "rgb(255,242,0)", border: "rgb(204,194,0)" },
  6: { bg: "rgb(255,127,39)", border: "rgb(204,102,31)" },
  7: { bg: "rgb(237,28,36)", border: "rgb(190,22,29)" },
  8: { bg: "rgb(163,73,164)", border: "rgb(130,58,131)" },
  9: { bg: "rgb(255,174,201)", border: "rgb(204,139,161)" },
  10: { bg: "rgb(255,255,255)", border: "rgb(204,204,204)" },
};

const RATING_COLORS: Record<number, { bg: string; border: string }> = {
  1: { bg: "rgb(34,177,76)", border: "rgb(27,142,61)" },
  2: { bg: "rgb(0,162,232)", border: "rgb(0,130,186)" },
  3: { bg: "rgb(255,201,14)", border: "rgb(204,161,11)" },
  4: { bg: "rgb(237,28,36)", border: "rgb(190,22,29)" },
};

function TierBadge(props: { tier: number }) {
  const colors = () => TIER_COLORS[props.tier] ?? TIER_COLORS[1];
  return (
    <span
      class="inline-flex items-center justify-center min-w-[28px] px-1.5 py-0.5 rounded-md text-xs font-bold text-black border"
      style={{
        "background-color": colors().bg,
        "border-color": colors().border,
      }}
    >
      T{props.tier}
    </span>
  );
}

function RatingBadge(props: { rating: number }) {
  const colors = () => RATING_COLORS[props.rating] ?? RATING_COLORS[1];
  return (
    <span
      class="inline-flex items-center justify-center min-w-[28px] px-1.5 py-0.5 rounded-md text-xs font-bold text-black border"
      style={{
        "background-color": colors().bg,
        "border-color": colors().border,
      }}
    >
      R{props.rating}
    </span>
  );
}

type StatusFilter = "all" | "uncleared" | "cleared";

export default function UserPage() {
  const params = useParams();
  const userId = () => Number(params.id);

  const [classId, setClassId] = createSignal(3);

  const user = createAsync(() => getUser(userId()));
  const allMaps = createAsync(() => getUserRecords(userId(), classId()));

  const [search, setSearch] = createSignal("");
  const [status, setStatus] = createSignal<StatusFilter>("uncleared");
  const [tierFilter, setTierFilter] = createSignal<Set<number>>(new Set());
  const [ratingFilter, setRatingFilter] = createSignal<Set<number>>(new Set());

  function toggleTier(t: number) {
    setTierFilter((prev) => {
      const next = new Set(prev);
      next.has(t) ? next.delete(t) : next.add(t);
      return next;
    });
  }

  function toggleRating(r: number) {
    setRatingFilter((prev) => {
      const next = new Set(prev);
      next.has(r) ? next.delete(r) : next.add(r);
      return next;
    });
  }

  const filteredMaps = createMemo(() => {
    const maps = allMaps() ?? [];
    const q = search().toLowerCase();
    const tiers = tierFilter();
    const ratings = ratingFilter();
    const s = status();

    return maps.filter((m) => {
      if (q && !m.name.toLowerCase().includes(q)) return false;
      if (tiers.size > 0 && !tiers.has(m.tier)) return false;
      if (ratings.size > 0 && !ratings.has(m.rating)) return false;
      if (s === "uncleared" && m.cleared) return false;
      if (s === "cleared" && !m.cleared) return false;
      return true;
    });
  });

  const stats = createMemo(() => {
    const maps = allMaps() ?? [];
    const cleared = maps.filter((m) => m.cleared).length;
    return { total: maps.length, cleared, uncleared: maps.length - cleared };
  });

  return (
    <Show
      when={user()}
      fallback={<p class="p-8 text-center">User not found</p>}
    >
      {(u) => (
        <main class="max-w-4xl mx-auto px-4 py-8">
          <div class="mb-6">
            <h1 class="text-3xl font-bold tracking-tight">{u().name}</h1>
            <p class="text-sm text-muted-foreground mt-1">{u().steamid}</p>
          </div>

          <div class="flex items-center justify-between mb-6">
            <div class="flex gap-1">
              <Button
                variant={classId() === 3 ? "default" : "outline"}
                size="sm"
                onClick={() => setClassId(3)}
              >
                Soldier
              </Button>
              <Button
                variant={classId() === 4 ? "default" : "outline"}
                size="sm"
                onClick={() => setClassId(4)}
              >
                Demoman
              </Button>
            </div>
            <div class="flex gap-4 text-sm">
              <span>
                <span class="font-semibold">{stats().cleared}</span>
                <span class="text-muted-foreground">
                  /{stats().total} cleared
                </span>
              </span>
              <span>
                <span class="font-semibold text-orange-400">
                  {stats().uncleared}
                </span>
                <span class="text-muted-foreground"> remaining</span>
              </span>
            </div>
          </div>

          {/* Filters */}
          <div class="space-y-3 mb-4">
            {/* Search + status */}
            <div class="flex gap-2 items-center">
              <input
                type="text"
                placeholder="Filter by map name..."
                value={search()}
                onInput={(e) => setSearch(e.currentTarget.value)}
                class="flex-1 rounded-md border border-input bg-background px-3 py-1.5 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <div class="flex gap-1">
                <For each={["all", "uncleared", "cleared"] as StatusFilter[]}>
                  {(s) => (
                    <Button
                      variant={status() === s ? "default" : "outline"}
                      size="sm"
                      onClick={() => setStatus(s)}
                    >
                      {s[0].toUpperCase() + s.slice(1)}
                    </Button>
                  )}
                </For>
              </div>
            </div>

            {/* Tier filter */}
            <div class="flex items-center gap-2">
              <span class="text-xs text-muted-foreground w-10 shrink-0">
                Tier
              </span>
              <div class="flex gap-1 flex-wrap">
                <For each={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}>
                  {(t) => (
                    <button
                      type="button"
                      class="inline-flex items-center justify-center min-w-[32px] px-1.5 py-0.5 rounded-md text-xs font-bold text-black border transition-opacity"
                      classList={{
                        "opacity-30":
                          tierFilter().size > 0 && !tierFilter().has(t),
                      }}
                      style={{
                        "background-color": TIER_COLORS[t].bg,
                        "border-color": TIER_COLORS[t].border,
                      }}
                      onClick={() => toggleTier(t)}
                    >
                      {t}
                    </button>
                  )}
                </For>
                <Show when={tierFilter().size > 0}>
                  <button
                    type="button"
                    class="text-xs text-muted-foreground hover:text-foreground ml-1"
                    onClick={() => setTierFilter(new Set())}
                  >
                    clear
                  </button>
                </Show>
              </div>
            </div>

            {/* Rating filter */}
            <div class="flex items-center gap-2">
              <span class="text-xs text-muted-foreground w-10 shrink-0">
                Rating
              </span>
              <div class="flex gap-1">
                <For each={[1, 2, 3, 4]}>
                  {(r) => (
                    <button
                      type="button"
                      class="inline-flex items-center justify-center min-w-[32px] px-1.5 py-0.5 rounded-md text-xs font-bold text-black border transition-opacity"
                      classList={{
                        "opacity-30":
                          ratingFilter().size > 0 && !ratingFilter().has(r),
                      }}
                      style={{
                        "background-color": RATING_COLORS[r].bg,
                        "border-color": RATING_COLORS[r].border,
                      }}
                      onClick={() => toggleRating(r)}
                    >
                      {r}
                    </button>
                  )}
                </For>
                <Show when={ratingFilter().size > 0}>
                  <button
                    type="button"
                    class="text-xs text-muted-foreground hover:text-foreground ml-1"
                    onClick={() => setRatingFilter(new Set())}
                  >
                    clear
                  </button>
                </Show>
              </div>
            </div>
          </div>

          <div class="text-xs text-muted-foreground mb-2">
            {filteredMaps().length} maps
          </div>

          <div class="rounded-md border overflow-hidden">
            <table class="w-full text-sm">
              <thead>
                <tr class="border-b bg-muted/50">
                  <th class="text-left py-2 px-3 font-medium">Map</th>
                  <th class="text-center py-2 px-2 font-medium w-16">Tier</th>
                  <th class="text-center py-2 px-2 font-medium w-16">Rating</th>
                  <th class="text-center py-2 px-2 font-medium w-20">Status</th>
                </tr>
              </thead>
              <tbody>
                <For
                  each={filteredMaps()}
                  fallback={
                    <tr>
                      <td
                        colspan="4"
                        class="text-center py-8 text-muted-foreground"
                      >
                        No maps found
                      </td>
                    </tr>
                  }
                >
                  {(m) => (
                    <tr class="border-b hover:bg-muted/30 transition-colors">
                      <td class="py-1.5 px-3">
                        <span class="font-mono text-xs">{m.name}</span>
                      </td>
                      <td class="text-center py-1.5 px-2">
                        <TierBadge tier={m.tier} />
                      </td>
                      <td class="text-center py-1.5 px-2">
                        <RatingBadge rating={m.rating} />
                      </td>
                      <td class="text-center py-1.5 px-2">
                        <Show
                          when={m.cleared}
                          fallback={
                            <span class="text-xs text-muted-foreground">—</span>
                          }
                        >
                          <span class="text-xs text-green-500 font-medium">
                            ✓
                          </span>
                        </Show>
                      </td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </div>
        </main>
      )}
    </Show>
  );
}
