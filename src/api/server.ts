"use server";
import { and, asc, eq, ilike, sql } from "drizzle-orm";
import { db } from "@/db";
import { maps, records, users } from "@/db/schema";

export async function searchUsersByName(query: string) {
  query = query.trim();
  if (!query) return [];
  return db
    .select()
    .from(users)
    .where(ilike(users.name, `%${query}%`))
    .limit(20);
}

export async function getUser(id: number) {
  const user = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return user[0] ?? null;
}

export async function getUserRecords(userId: number, classId: number) {
  const userRecords = await db
    .select({
      id: maps.id,
      name: maps.name,
      tier: classId === 3 ? maps.tierSoldier : maps.tierDemoman,
      rating: classId === 3 ? maps.ratingSoldier : maps.ratingDemoman,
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
    .orderBy(asc(classId === 3 ? maps.tierSoldier : maps.tierDemoman));

  return userRecords;
}
