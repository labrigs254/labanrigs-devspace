
-- Create visits table to track portfolio visits
CREATE TABLE public.visits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  visited_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  page TEXT DEFAULT '/'
);

-- Enable RLS but allow public inserts and reads (no auth needed for a portfolio)
ALTER TABLE public.visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can record a visit"
ON public.visits FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can count visits"
ON public.visits FOR SELECT
USING (true);
