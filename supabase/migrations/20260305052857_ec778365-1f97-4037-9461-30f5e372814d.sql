
CREATE TABLE public.projects (
  id serial PRIMARY KEY,
  name text NOT NULL UNIQUE,
  description text,
  language text DEFAULT 'TypeScript',
  stargazers_count integer DEFAULT 0,
  forks_count integer DEFAULT 0,
  topics text[] DEFAULT '{}',
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read projects" ON public.projects
  FOR SELECT USING (true);

CREATE POLICY "Admins can insert projects" ON public.projects
  FOR INSERT TO authenticated
  WITH CHECK (public.is_admin(auth.uid()));

CREATE POLICY "Admins can update projects" ON public.projects
  FOR UPDATE TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Admins can delete projects" ON public.projects
  FOR DELETE TO authenticated
  USING (public.is_admin(auth.uid()));

INSERT INTO public.projects (name, description, language, stargazers_count, forks_count, topics, display_order) VALUES
  ('WITHYOU', 'A modern ecommerce website for seamless online shopping experiences', 'TypeScript', 12, 3, ARRAY['ecommerce', 'react', 'tailwindcss'], 1),
  ('SOCIALLOOP', 'A social media platform designed for creators to connect and grow', 'TypeScript', 8, 2, ARRAY['social-media', 'creators', 'react'], 2),
  ('TASKLINKWORLD', 'A freelancer platform connecting talent with work opportunities worldwide', 'TypeScript', 6, 1, ARRAY['freelance', 'jobs', 'marketplace'], 3),
  ('NOVA', 'Hospital management system for efficient healthcare administration', 'TypeScript', 10, 4, ARRAY['healthcare', 'management', 'dashboard'], 4),
  ('PAMOJABET', 'An online gambling and betting platform with real-time odds', 'JavaScript', 5, 1, ARRAY['betting', 'gambling', 'realtime'], 5),
  ('RIGS AI', 'AI-powered platform for managing and creating websites effortlessly', 'TypeScript', 15, 5, ARRAY['ai', 'website-builder', 'automation'], 6),
  ('GUARDIAN EYE', 'An advanced Rigs security system for mobile phones. When a phone is stolen and the thief enters an incorrect password 2 times, the system automatically captures a selfie photo and sends it to the registered email address for identification and recovery.', 'TypeScript', 20, 7, ARRAY['security', 'mobile', 'anti-theft', 'surveillance'], 7);
