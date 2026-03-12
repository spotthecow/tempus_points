import type { InferSelectModel } from "drizzle-orm";
import type { maps, records, users } from "./schema";

export type User = InferSelectModel<typeof users>;
export type Map = InferSelectModel<typeof maps>;
export type Record = InferSelectModel<typeof records>;
