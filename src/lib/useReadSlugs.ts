"use client";

import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { useUser } from "./useUser";

/** 로그인한 사용자가 읽은 주제 slug 목록 (로그아웃이면 빈 집합) */
export function useReadSlugs() {
  const user = useUser();
  const [read, setRead] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (!supabase || !user) return;
    supabase
      .from("topic_views")
      .select("slug")
      .then(({ data }) => setRead(new Set((data ?? []).map((r) => r.slug as string))));
  }, [user]);
  return { user, read: user ? read : new Set<string>() };
}
