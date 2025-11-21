-- Add unique constraint to prevent duplicate reviews from same user on same book
ALTER TABLE public.reviews
ADD CONSTRAINT reviews_user_book_unique UNIQUE (user_id, book_id);