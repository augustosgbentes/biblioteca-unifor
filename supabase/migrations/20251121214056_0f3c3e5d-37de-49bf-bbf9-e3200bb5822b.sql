-- Add approved column to reviews table
ALTER TABLE public.reviews 
ADD COLUMN approved boolean NOT NULL DEFAULT false;

-- Update RLS policies for reviews to show only approved reviews to regular users
DROP POLICY IF EXISTS "Anyone can view reviews" ON public.reviews;

CREATE POLICY "Users can view approved reviews" 
ON public.reviews 
FOR SELECT 
USING (approved = true OR auth.uid() = user_id);

CREATE POLICY "Admins can view all reviews" 
ON public.reviews 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update reviews" 
ON public.reviews 
FOR UPDATE 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Update RLS policies for rentals to allow admins to view all rentals
CREATE POLICY "Admins can view all rentals" 
ON public.rentals 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));