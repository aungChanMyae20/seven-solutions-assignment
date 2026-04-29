-- SQL commands to set up feedback table with proper RLS policies
-- Run these in your Supabase SQL Editor (Dashboard > SQL Editor)

-- 1. Create the feedback table (if it doesn't exist)
CREATE TABLE IF NOT EXISTS feedback (
    id SERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    email TEXT,
    username TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Enable Row Level Security
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- 3. Create policy for anonymous users to insert feedback
CREATE POLICY "Allow anonymous feedback submission" ON feedback
FOR INSERT TO anon
WITH CHECK (true);

-- 4. Create policy for anonymous users to read feedback
CREATE POLICY "Allow anonymous feedback reading" ON feedback
FOR SELECT TO anon
USING (true);

-- 5. Optional: Create policy for authenticated users to do everything
CREATE POLICY "Allow authenticated users full access" ON feedback
FOR ALL TO authenticated
USING (true)
WITH CHECK (true);