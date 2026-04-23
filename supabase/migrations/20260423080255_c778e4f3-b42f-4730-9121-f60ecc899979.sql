-- Fix function search_path
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Tighten orders insert policy
DROP POLICY IF EXISTS "Anyone can place an order" ON public.orders;

CREATE POLICY "Guests or owners can place an order"
  ON public.orders FOR INSERT
  WITH CHECK (user_id IS NULL OR user_id = auth.uid());