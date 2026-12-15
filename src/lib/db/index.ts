import "server-only";
import { localRepo } from "./local";
import { supabaseRepo } from "./supabase";
import type { Repo } from "./repo";

export const usingSupabase = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

export const repo: Repo = usingSupabase ? supabaseRepo : localRepo;

export const newId = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 12)}`;
