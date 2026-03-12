import { query } from "@solidjs/router";
import {
  getUser as gU,
  getUserRecords as gUR,
  searchUsersByName as sUBN,
} from "@/api/server";

export const searchUsers = query(sUBN, "searchUsers");
export const getUser = query(gU, "getUser");
export const getUserRecords = query(gUR, "getUserRecords");
