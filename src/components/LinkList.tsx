"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
};

export default function LinkList({ links }: Props) {
  // 데이터를 받기 전에는 모두 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: Record<string, number> }) => {
        if (cancelled) return;
        // 불러오는 사이에 누른 클릭이 사라지지 않도록 더 큰 값을 유지합니다.
        setCounts((prev) => {
          const next = { ...data.counts };
          for (const id in prev) next[id] = Math.max(next[id] ?? 0, prev[id]);
          return next;
        });
      })
      .catch((err) => console.error("클릭 수를 불러오지 못했습니다:", err));
    return () => {
      cancelled = true;
    };
  }, []);

  function handleClick(id: string) {
    // 화면 숫자는 바로 올리고, 서버 저장은 뒤에서 처리합니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    // keepalive: 페이지를 벗어나는 중에도 요청이 끝까지 전송되도록 합니다.
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    }).catch((err) => console.error("클릭 수를 저장하지 못했습니다:", err));
  }

  return (
    <>
      {links.map((link) => (
        <LinkCard
          key={link.id}
          title={link.title}
          url={link.url}
          emoji={link.emoji}
          clickCount={counts[link.id] ?? 0}
          onClick={() => handleClick(link.id)}
        />
      ))}
    </>
  );
}
