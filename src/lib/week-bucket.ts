/**
 * 주차 과제 묶음: 같은 [수강반, 주차]라도 예습 영상과 복습(일반) 영상은 외부 "과제 점검"에 따로 보낸다.
 * 예습 영상은 한 주 앞 주차에 넣으므로, 복습 영상과 섞이면 "주차 영상 전부 완료" 조건에 막혀 결과가 늦게 간다.
 * 예습 base 는 일반 base(`class-…-week-…`)로 시작하지 않게 만들어 교육원별 링크(`${base}-${교육원}`) 판정과 겹치지 않게 한다.
 */
import { formatWeekLabel } from "./week";

export function weekExternalBase(classId: string, weekLabel: string, preview: boolean): string {
  return preview ? `class-${classId}-preview-${weekLabel}` : `class-${classId}-week-${weekLabel}`;
}

export function weekAssignmentName(className: string, weekLabel: string, preview: boolean): string {
  return `${className} ${formatWeekLabel(weekLabel)} ${preview ? "예습 영상 과제" : "영상 과제"}`.slice(
    0,
    200,
  );
}

export function weekBucketLabel(weekLabel: string, preview: boolean): string {
  return preview ? `${formatWeekLabel(weekLabel)} 예습` : formatWeekLabel(weekLabel);
}

/** 화면·서버 함수 사이에서 묶음을 한 글자로 주고받는 키: "2026-12-1" 또는 "2026-12-1:preview" */
export const WEEK_BUCKET_KEY_RE = /^\d{4}-\d{2}-[1-5](:preview)?$/;

export function weekBucketKey(weekLabel: string, preview: boolean): string {
  return preview ? `${weekLabel}:preview` : weekLabel;
}

export function parseWeekBucketKey(key: string): { weekLabel: string; preview: boolean } {
  const preview = key.endsWith(":preview");
  return { weekLabel: preview ? key.slice(0, -":preview".length) : key, preview };
}

/**
 * 폴더(또는 그 위 폴더) 이름에 "예습"이 들어 있으면 예습 영상으로 본다.
 * 업로드 화면에서 폴더를 고르면 '예습 영상'이 자동으로 켜지고, 수강반 화면에서 폴더를 옮기면 서버가 맞춘다.
 */
export function isPreviewFolder(
  folders: readonly { id: string; name: string; parent_folder_id?: string | null }[],
  folderId: string | null | undefined,
): boolean {
  const byId = new Map(folders.map((f) => [f.id, f]));
  let cur = folderId ? byId.get(folderId) : undefined;
  for (let guard = 0; cur && guard < 20; guard++) {
    if (cur.name.replace(/\s+/g, "").includes("예습")) return true;
    cur = cur.parent_folder_id ? byId.get(cur.parent_folder_id) : undefined;
  }
  return false;
}
