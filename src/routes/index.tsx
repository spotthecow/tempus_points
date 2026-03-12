import { createSignal, For, Show } from "solid-js";
import { searchUsers } from "@/api";
import type { User } from "@/db/types";

export default function Home() {
  const [users, setUsers] = createSignal<User[]>([]);

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    const name = data.get("search") as string;
    const res = await searchUsers(name);
    setUsers(res);
  }

  return (
    <main class="w-full p-4 space-y-2">
      <h2>Search by user</h2>
      <form onSubmit={handleSubmit}>
        <input type="search" name="search" placeholder="user" />
        <button type="submit">Search</button>
      </form>
      <Show when={users().length > 0}>
        <ul>
          <For each={users()}>
            {(user) => (
              <li>
                <a href={`user/${user.id}`}>{user.name}</a>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </main>
  );
}
