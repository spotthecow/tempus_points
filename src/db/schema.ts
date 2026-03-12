import {
  doublePrecision,
  foreignKey,
  index,
  integer,
  jsonb,
  pgTable,
  smallint,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

export const maps = pgTable(
  "maps",
  {
    id: integer().primaryKey().notNull(),
    name: text().notNull(),
    tierSoldier: smallint("tier_soldier").notNull(),
    tierDemoman: smallint("tier_demoman").notNull(),
    ratingSoldier: smallint("rating_soldier").notNull(),
    ratingDemoman: smallint("rating_demoman").notNull(),
    zoneCounts: jsonb("zone_counts").default({}).notNull(),
    authors: jsonb().default([]).notNull(),
    videoSoldier: text("video_soldier"),
    videoDemoman: text("video_demoman"),
    fetchedAt: timestamp("fetched_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_maps_tier_demoman").using(
      "btree",
      table.tierDemoman.asc().nullsLast().op("int2_ops"),
    ),
    index("idx_maps_tier_soldier").using(
      "btree",
      table.tierSoldier.asc().nullsLast().op("int2_ops"),
    ),
  ],
);

export const records = pgTable(
  "records",
  {
    id: integer().primaryKey().notNull(),
    mapId: integer("map_id").notNull(),
    userId: integer("user_id").notNull(),
    class: smallint().notNull(),
    duration: doublePrecision().notNull(),
    date: timestamp({ withTimezone: true, mode: "string" }).notNull(),
    fetchedAt: timestamp("fetched_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_results_user_class").using(
      "btree",
      table.userId.asc().nullsLast().op("int4_ops"),
      table.class.asc().nullsLast().op("int2_ops"),
    ),
    foreignKey({
      columns: [table.mapId],
      foreignColumns: [maps.id],
      name: "records_map_id_fkey",
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "records_user_id_fkey",
    }),
    unique("records_user_id_map_id_class_key").on(
      table.mapId,
      table.userId,
      table.class,
    ),
  ],
);

export const users = pgTable("users", {
  id: integer().primaryKey().notNull(),
  steamid: text().notNull(),
  name: text().notNull(),
});
