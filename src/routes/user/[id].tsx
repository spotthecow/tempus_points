import { createAsync, useParams } from "@solidjs/router";
import { For, Show } from "solid-js";
import { getUser, getUserRecords } from "@/api";

export default function UserPage() {
  const params = useParams();
  const user = createAsync(() => getUser(Number(params.id)));
  const userRecords = createAsync(() => getUserRecords(Number(params.id), 3));

  return (
    <Show when={user()} fallback={<p>User not found</p>}>
      {(u) => (
        <main class="w-xl">
          <h1>{u().name}</h1>
          <ul>
            <For each={userRecords()} fallback={<div>no records found</div>}>
              {(item, _index) => (
                <li>
                  map: {item.name} tier: {item.tier} rating: {item.rating}{" "}
                  cleared: {item.cleared ? "yes" : "no"}
                </li>
              )}
            </For>
          </ul>
        </main>
      )}
    </Show>
  );
}
