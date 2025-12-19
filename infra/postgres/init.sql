-- Enable pgvector extension for future embedding similarity search
CREATE EXTENSION IF NOT EXISTS vector;

-- Enable pg_trgm for trigram-based similarity search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Enable uuid-ossp as fallback (gen_random_uuid() is built-in on pg13+)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
