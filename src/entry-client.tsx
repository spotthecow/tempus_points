// @refresh reload
import { mount, StartClient } from "@solidjs/start/client";

// biome-ignore lint/style/noNonNullAssertion: override
mount(() => <StartClient />, document.getElementById("app")!);
