/*
  # Daily Notes with Location Schema

  1. New Tables
    - `notes`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `content` (text) - The note text
      - `latitude` (double precision) - Location latitude
      - `longitude` (double precision) - Location longitude
      - `created_at` (timestamptz) - Timestamp when note was created
  
  2. Security
    - Enable RLS on `notes` table
    - Add policy for users to read their own notes
    - Add policy for users to create their own notes
    - Add policy for users to delete their own notes
  
  3. Indexes
    - Index on user_id and created_at for efficient querying of today's notes
*/

CREATE TABLE IF NOT EXISTS notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  latitude double precision,
  longitude double precision,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Users can read their own notes
CREATE POLICY "Users can read own notes"
  ON notes
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Users can create their own notes
CREATE POLICY "Users can create own notes"
  ON notes
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own notes
CREATE POLICY "Users can delete own notes"
  ON notes
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Index for efficient querying
CREATE INDEX IF NOT EXISTS notes_user_created_idx ON notes(user_id, created_at DESC);