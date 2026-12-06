-- P101 中央分析唯讀驗證。
SELECT project_code, canonical_origin, enabled
FROM p101_analytics."TblP101AnalyticsProjects"
WHERE project_code = 'P151';
