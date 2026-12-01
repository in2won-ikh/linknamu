import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

// 매 요청마다 최신 클릭 수를 읽어야 하므로 정적 캐시를 끕니다.
export const dynamic = "force-dynamic";

const linkIds = new Set(profile.links.map((link) => link.id));

// GET /api/clicks → { counts: { github: 3, orcid: 0, ... } }
export async function GET() {
  try {
    const collection = await getClicksCollection();
    const docs = await collection.find({ _id: { $in: Array.from(linkIds) } }).toArray();

    const counts: Record<string, number> = {};
    for (const id of Array.from(linkIds)) counts[id] = 0;
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json({ counts });
  } catch (err) {
    console.error("클릭 수 조회 실패:", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// POST /api/clicks  body: { id: "github" } → 해당 링크 클릭 수 +1
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크 id만 허용해서 아무 키나 DB에 쌓이지 않게 합니다.
  if (typeof id !== "string" || !linkIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const collection = await getClicksCollection();
    const result = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: result?.count ?? 1 });
  } catch (err) {
    console.error("클릭 수 저장 실패:", err);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
