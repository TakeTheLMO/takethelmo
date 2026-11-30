import "server-only";
import { localAuth } from "../local-auth/database";
import { PortalContentStore } from "./database";
import { defaultDocument, type MenuDocument } from "./model";
export async function portalContent() { return new PortalContentStore((await localAuth()).db); }

/** 공개 화면용 게시 내용 조회. 포털 DB 가 꺼져 있어도(예: Supabase 일시정지) 페이지가 500 으로 죽지 않게
 *  기본 문구(게시물 없음)로 대체한다. 쓰기·관리 화면은 이 함수를 쓰지 말고 portalContent() 오류를 그대로 드러낸다. */
export async function publishedContent(path: string): Promise<MenuDocument> {
  try { return await (await portalContent()).published(path); }
  catch (error) { console.error("[portal-content] 게시 내용 조회 실패, 기본 문구로 대체:", path, error); return defaultDocument(path); }
}
