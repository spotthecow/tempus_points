"use server";
import { and, asc, count, desc, eq, gt, ilike, sql } from "drizzle-orm";
import { db } from "@/db";
import { maps, records, users } from "@/db/schema";

export async function searchUsersByName(query: string) {
  query = query.trim();
  if (!query) return [];
  return db
    .select({
      id: users.id,
      name: users.name,
      steamid: users.steamid,
      completions: count(records.id).as("completions"),
    })
    .from(users)
    .leftJoin(records, eq(records.userId, users.id))
    .where(ilike(users.name, `%${query}%`))
    .groupBy(users.id)
    .orderBy(desc(count(records.id)))
    .limit(20);
}

export async function getUser(id: number) {
  const user = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return user[0] ?? null;
}

export const getUserRecords = async (userId: number, classId: number) => {
  const tierCol = classId === 3 ? maps.tierSoldier : maps.tierDemoman;
  const ratingCol = classId === 3 ? maps.ratingSoldier : maps.ratingDemoman;
  return db
    .select({
      id: maps.id,
      name: maps.name,
      tier: tierCol,
      rating: ratingCol,
      cleared: sql<boolean>`${records.id} is not null`.as("cleared"),
    })
    .from(maps)
    .leftJoin(
      records,
      and(
        eq(records.mapId, maps.id),
        eq(records.userId, userId),
        eq(records.class, classId),
      ),
    )
    .where(gt(tierCol, 0))
    .orderBy(asc(tierCol));
};
