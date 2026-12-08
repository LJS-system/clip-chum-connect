-- 예습 영상: 같은 주차라도 복습 영상과 따로 외부 "과제 점검" 과제로 보낸다
ALTER TABLE public.videos ADD COLUMN IF NOT EXISTS is_preview boolean NOT NULL DEFAULT false;
--> statement-breakpoint
ALTER TABLE public.external_assignment_links ADD COLUMN IF NOT EXISTS is_preview boolean NOT NULL DEFAULT false;
