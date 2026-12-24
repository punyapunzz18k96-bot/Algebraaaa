SELECT
    tc.table_name,
    kcu.column_name,
    tc.constraint_type,
    tc.constraint_name
FROM information_schema.table_constraints tc
JOIN information_schema.key_column_usage kcu
    ON tc.constraint_name = kcu.constraint_name
    AND tc.table_schema = kcu.table_schema
WHERE tc.table_schema = 'public'
  AND tc.table_name IN ('users', 'members', 'projects')
  AND tc.constraint_type = 'PRIMARY KEY'
ORDER BY tc.table_name;