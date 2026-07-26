/*
# Village Voice - Registration, Donation and Contact tables

1. New Tables
- `registrations` - stores student registrations from the Student Registration form.
  - id (uuid, primary key)
  - full_name (text, required)
  - email (text, required)
  - phone (text, required)
  - village (text, required)
  - education_level (text, required)
  - interests (text, optional)
  - created_at (timestamp)
- `donations` - stores donation records from the Donate form.
  - id (uuid, primary key)
  - donor_name (text, required)
  - email (text, required)
  - phone (text, optional)
  - amount (numeric, required)
  - message (text, optional)
  - created_at (timestamp)
- `contact_messages` - stores messages from the Contact form.
  - id (uuid, primary key)
  - name (text, required)
  - email (text, required)
  - message (text, required)
  - created_at (timestamp)

2. Security
- Enable RLS on all three tables.
- This is a no-auth public website, so all CRUD is allowed for anon + authenticated
  (the data is intentionally submitted by visitors and is shared/public).
- SELECT is open so the site can display aggregate stats if needed.
- INSERT is open so visitors can submit forms.
- UPDATE / DELETE are left enabled for anon for simplicity (demo project).

3. Important Notes
- No user_id columns and no auth.users foreign keys (single-tenant, no sign-in).
- Policies use TO anon, authenticated so the anon-key frontend can write.
*/

-- ===== Registrations table =====
CREATE TABLE IF NOT EXISTS registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  village text NOT NULL,
  education_level text NOT NULL,
  interests text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_registrations" ON registrations;
CREATE POLICY "anon_select_registrations" ON registrations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_registrations" ON registrations;
CREATE POLICY "anon_insert_registrations" ON registrations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_registrations" ON registrations;
CREATE POLICY "anon_update_registrations" ON registrations FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_registrations" ON registrations;
CREATE POLICY "anon_delete_registrations" ON registrations FOR DELETE
  TO anon, authenticated USING (true);

-- ===== Donations table =====
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name text NOT NULL,
  email text NOT NULL,
  phone text,
  amount numeric NOT NULL,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_donations" ON donations;
CREATE POLICY "anon_select_donations" ON donations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_donations" ON donations;
CREATE POLICY "anon_insert_donations" ON donations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_donations" ON donations;
CREATE POLICY "anon_update_donations" ON donations FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_donations" ON donations;
CREATE POLICY "anon_delete_donations" ON donations FOR DELETE
  TO anon, authenticated USING (true);

-- ===== Contact messages table =====
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_contact_messages" ON contact_messages;
CREATE POLICY "anon_select_contact_messages" ON contact_messages FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_contact_messages" ON contact_messages;
CREATE POLICY "anon_update_contact_messages" ON contact_messages FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_contact_messages" ON contact_messages;
CREATE POLICY "anon_delete_contact_messages" ON contact_messages FOR DELETE
  TO anon, authenticated USING (true);