-- 僅供 P101 平台管理者於中央 Supabase 執行。
-- 此檔不可加入 P151 自動 migration。
INSERT INTO p101_analytics."TblP101AnalyticsProjects" (project_code, canonical_origin, enabled)
VALUES ('P151', 'https://bagilu.github.io', true)
ON CONFLICT (project_code) DO UPDATE
SET canonical_origin = EXCLUDED.canonical_origin,
    enabled = EXCLUDED.enabled;
