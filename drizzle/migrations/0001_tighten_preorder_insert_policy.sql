DROP POLICY IF EXISTS "Visitors can sign up" ON public.preorder_signups;
CREATE POLICY "Visitors can sign up" ON public.preorder_signups
FOR INSERT TO anon
WITH CHECK (
  char_length(btrim(first_name)) BETWEEN 1 AND 80
  AND char_length(email) BETWEEN 3 AND 255
  AND email = lower(email)
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND created_at BETWEEN now() - interval '1 minute' AND now() + interval '1 minute'
);