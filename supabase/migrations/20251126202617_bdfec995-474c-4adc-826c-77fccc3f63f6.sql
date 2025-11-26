-- Adicionar status 'rejected' ao enum rental_status
ALTER TYPE public.rental_status ADD VALUE IF NOT EXISTS 'rejected';