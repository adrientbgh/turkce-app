Create a new Supabase database migration.

Description: $ARGUMENTS

Steps:
1. Read the current schema in the CLAUDE.md and any existing migration files in /supabase/migrations/
2. Create a new migration file with timestamp prefix: YYYYMMDDHHMMSS_description.sql
3. Write the SQL migration (CREATE TABLE, ALTER TABLE, etc.)
4. Add Row Level Security (RLS) policies:
   - Teachers can read/write their own lessons, exercises, and all student data
   - Students can only read their own assignments, submissions, and progress
   - Students can insert submissions for their own assignments
5. Add appropriate indexes for frequently queried columns
6. Update the shared types by running: npx supabase gen types typescript --local
7. Verify the migration applies cleanly: npx supabase db reset
