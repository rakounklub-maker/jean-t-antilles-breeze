CREATE TABLE public.preorder_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL CHECK (char_length(first_name) BETWEEN 1 AND 80),
  email text NOT NULL UNIQUE CHECK (char_length(email) BETWEEN 3 AND 255),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.preorder_signups TO anon;
GRANT ALL ON public.preorder_signups TO service_role;
ALTER TABLE public.preorder_signups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can sign up" ON public.preorder_signups FOR INSERT TO anon WITH CHECK (true);