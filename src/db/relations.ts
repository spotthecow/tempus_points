import { relations } from "drizzle-orm/relations";
import { maps, records, users } from "@/db/schema";

export const recordsRelations = relations(records, ({ one }) => ({
  map: one(maps, {
    fields: [records.mapId],
    references: [maps.id],
  }),
  user: one(users, {
    fields: [records.userId],
    references: [users.id],
  }),
}));

export const mapsRelations = relations(maps, ({ many }) => ({
  records: many(records),
}));

export const usersRelations = relations(users, ({ many }) => ({
  records: many(records),
}));
