
-- Create admin_users table to restrict access
CREATE TABLE public.admin_users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read own record" ON public.admin_users
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

-- Security definer function to check admin
CREATE OR REPLACE FUNCTION public.is_admin(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = _user_id
  )
$$;

-- Project screenshots storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('project-screenshots', 'project-screenshots', true);

CREATE POLICY "Anyone can view project screenshots" ON storage.objects
  FOR SELECT USING (bucket_id = 'project-screenshots');

CREATE POLICY "Admins can upload project screenshots" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-screenshots' AND public.is_admin(auth.uid()));

CREATE POLICY "Admins can update project screenshots" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'project-screenshots' AND public.is_admin(auth.uid()));

CREATE POLICY "Admins can delete project screenshots" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'project-screenshots' AND public.is_admin(auth.uid()));
