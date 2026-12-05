-- Magic Learning Academy: Super Administrator student-account approval status
ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS is_approved boolean NOT NULL DEFAULT true;

UPDATE public.students SET is_approved = true WHERE is_approved IS NULL;

CREATE INDEX IF NOT EXISTS students_is_approved_created_at_idx
  ON public.students (is_approved, created_at DESC);

-- Existing students remain approved. New accounts created by the Admin panel
-- can be marked pending; the Edge Function blocks their Auth sign-in until approved.
