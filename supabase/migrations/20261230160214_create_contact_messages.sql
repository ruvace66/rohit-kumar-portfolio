/*
# Create contact_messages table for portfolio contact form

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - sender's name
  - `email` (text, not null) - sender's email address
  - `subject` (text, not null) - message subject line
  - `message` (text, not null) - message body
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT only to `anon` and `authenticated` (visitors submit messages; nothing is publicly readable).
- INSERT policy with basic validation: required fields must be non-empty and reasonably sized.
- No SELECT/UPDATE/DELETE policies: messages are private and can only be read by the owner via direct database access.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anyone_can_send_contact_message" ON contact_messages;
CREATE POLICY "anyone_can_send_contact_message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) BETWEEN 1 AND 120
  AND length(email) BETWEEN 3 AND 254
  AND length(subject) BETWEEN 1 AND 200
  AND length(message) BETWEEN 1 AND 5000
);
