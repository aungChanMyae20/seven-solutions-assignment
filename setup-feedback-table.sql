-- Run this entire script in the Supabase SQL Editor to configure table access,
-- row-level security, and Realtime. Anonymous clients can read display fields
-- but cannot read email addresses or modify existing rows.
BEGIN;

CREATE TABLE IF NOT EXISTS public.feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    message TEXT NOT NULL,
    email TEXT,
    username TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

REVOKE ALL PRIVILEGES ON TABLE public.feedback FROM PUBLIC, anon, authenticated;
REVOKE SELECT (email) ON TABLE public.feedback FROM PUBLIC, anon, authenticated;
GRANT INSERT (message, email, username) ON TABLE public.feedback TO anon;
GRANT SELECT (id, message, username, created_at) ON TABLE public.feedback TO anon;

DROP POLICY IF EXISTS "Allow insert for everyone" ON public.feedback;
DROP POLICY IF EXISTS "Allow anonymous feedback submission" ON public.feedback;
DROP POLICY IF EXISTS "Allow anonymous feedback reading" ON public.feedback;
DROP POLICY IF EXISTS "Allow authenticated users full access" ON public.feedback;

CREATE POLICY "Allow anonymous feedback submission" ON public.feedback
FOR INSERT TO anon
WITH CHECK (true);

CREATE POLICY "Allow anonymous feedback reading" ON public.feedback
FOR SELECT TO anon
USING (true);

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_publication_tables
        WHERE pubname = 'supabase_realtime'
          AND schemaname = 'public'
          AND tablename = 'feedback'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.feedback;
    END IF;
END
$$;

COMMIT;
