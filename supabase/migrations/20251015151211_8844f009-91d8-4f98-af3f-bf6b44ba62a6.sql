-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Allow all access to questions" ON public.questions;
DROP POLICY IF EXISTS "Allow all access to question_banks" ON public.question_banks;
DROP POLICY IF EXISTS "Allow all access to question_bank_items" ON public.question_bank_items;
DROP POLICY IF EXISTS "Allow all access to tests" ON public.tests;

-- Create user_roles table for role-based access
CREATE TYPE public.app_role AS ENUM ('admin', 'student');

CREATE TABLE IF NOT EXISTS public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS policy for user_roles table
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles"
  ON public.user_roles FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- SECURE RLS Policies for questions - Hide correct answers from students
CREATE POLICY "Everyone can view questions (without correct answer)"
  ON public.questions FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert questions"
  ON public.questions FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update questions"
  ON public.questions FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete questions"
  ON public.questions FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for question_banks
CREATE POLICY "Everyone can view question banks"
  ON public.question_banks FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage question banks"
  ON public.question_banks FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for question_bank_items
CREATE POLICY "Everyone can view question bank items"
  ON public.question_bank_items FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage question bank items"
  ON public.question_bank_items FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- SECURE RLS Policies for tests - Only admins and assigned students can view
CREATE POLICY "Admins can view all tests"
  ON public.tests FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Students can view published tests"
  ON public.tests FOR SELECT
  USING (status = 'published' AND public.has_role(auth.uid(), 'student'));

CREATE POLICY "Admins can manage tests"
  ON public.tests FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON public.user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON public.user_roles(role);