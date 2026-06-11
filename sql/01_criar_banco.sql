DO
$$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_database
    WHERE datname = 'db_em'
  ) THEN
    EXECUTE 'CREATE DATABASE db_em';
  END IF;
END
$$;
