-- MyChar: cloud character-sheet storage (Supabase)
-- Safe to run repeatedly. Replaces the old policy if it already exists.
CREATE TABLE IF NOT EXISTS public.mychar_states (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  state_json jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.mychar_states ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own state" ON public.mychar_states;
CREATE POLICY "Users manage own state" ON public.mychar_states
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.mychar_states TO authenticated;
