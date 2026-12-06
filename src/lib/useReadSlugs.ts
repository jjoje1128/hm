"use client";

import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { useUser } from "./useUser";

const EMPTY: Set<string> = new Set();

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
  // 매 렌더 새 Set을 만들면 read를 의존하는 effect가 무한 반복됩니다.
  return { user, read: user ? read : EMPTY };
}
