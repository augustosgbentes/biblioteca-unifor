-- Add status column to rentals table
CREATE TYPE rental_status AS ENUM ('pending', 'active', 'return_pending', 'returned');

ALTER TABLE public.rentals 
ADD COLUMN status rental_status NOT NULL DEFAULT 'pending';

-- Update existing rentals to 'active' status
UPDATE public.rentals 
SET status = CASE 
  WHEN returned_at IS NOT NULL THEN 'returned'::rental_status
  ELSE 'active'::rental_status
END;

-- Add RLS policy for admins to update rental status
CREATE POLICY "Admins can update rental status"
ON public.rentals
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));