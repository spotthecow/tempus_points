import { useNavigate } from "@solidjs/router";
import { createSignal, For, Show } from "solid-js";
import { searchUsers } from "@/api";
import { Button } from "@/components/ui/button";
import type { User } from "@/db/types";

export default function Home() {
  const [users, setUsers] = createSignal<User[]>([]);
  const [open, setOpen] = createSignal(false);
  const navigate = useNavigate();
  let debounceTimer: ReturnType<typeof setTimeout>;

  function handleInput(e: InputEvent) {
    const value = (e.target as HTMLInputElement).value;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      if (value.length < 2) {
        setUsers([]);
        setOpen(false);
        return;
      }
      const res = await searchUsers(value);
      setUsers(res);
      setOpen(true);
    }, 300);
  }

  function selectFirst() {
    const list = users();
    if (list.length > 0) {
      navigate(`/user/${list[0].id}`);
    }
  }

  return (
    <main class="min-h-screen flex flex-col items-center pt-[30vh] p-4 space-y-4">
      <h1 class="text-4xl font-bold">Tempus Points</h1>
      <div class="relative flex gap-2 w-full max-w-xl">
        <input
          type="text"
          placeholder="Search for a player..."
          onInput={handleInput}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              selectFirst();
            }
          }}
          onFocus={() => users().length > 0 && setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
          class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Show when={open()}>
          <ul class="absolute z-10 top-full mt-1 w-full rounded-md border bg-popover shadow-md">
            <Show
              when={users().length > 0}
              fallback={
                <li class="px-3 py-2 text-sm text-muted-foreground">
                  No results found
                </li>
              }
            >
              <For each={users()}>
                {(user) => (
                  <li>
                    <button
                      type="button"
                      class="w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground"
                      onMouseDown={() => navigate(`/user/${user.id}`)}
                    >
                      {user.name}
                    </button>
                  </li>
                )}
              </For>
            </Show>
          </ul>
        </Show>
        <Button class="w-24" onMouseDown={selectFirst}>
          Go
        </Button>
      </div>
    </main>
  );
}
