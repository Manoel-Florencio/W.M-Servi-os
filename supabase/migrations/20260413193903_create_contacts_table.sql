/*
  # Create contacts table for W.M Serviços contact form

  ## Summary
  Creates a table to store contact form submissions from the W.M Serviços website.

  ## New Tables
  - `contacts`
    - `id` (uuid, primary key) – unique identifier
    - `name` (text) – sender's full name
    - `phone` (text) – sender's phone number
    - `email` (text) – sender's email address
    - `message` (text) – message body
    - `created_at` (timestamptz) – submission timestamp

  ## Security
  - RLS enabled on `contacts` table
  - Anonymous users can INSERT (submit forms)
  - Only authenticated users (admins) can SELECT
*/

CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL DEFAULT '',
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contacts
  FOR INSERT
  TO anon
  WITH CHECK (
    name <> '' AND
    email <> '' AND
    message <> ''
  );

CREATE POLICY "Authenticated users can view contacts"
  ON contacts
  FOR SELECT
  TO authenticated
  USING (true);
