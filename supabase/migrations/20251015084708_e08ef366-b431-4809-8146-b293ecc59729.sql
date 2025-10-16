-- Create questions table to store individual questions
CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_text TEXT NOT NULL,
  options JSONB NOT NULL DEFAULT '[]',
  correct_answer INTEGER NOT NULL,
  category TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  marks INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create question_banks table to store collections of questions
CREATE TABLE IF NOT EXISTS public.question_banks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bank_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  total_questions INTEGER NOT NULL DEFAULT 0,
  total_marks INTEGER NOT NULL DEFAULT 0,
  categories JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create junction table for questions in banks
CREATE TABLE IF NOT EXISTS public.question_bank_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_bank_id UUID NOT NULL REFERENCES public.question_banks(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(question_bank_id, question_id)
);

-- Create tests table
CREATE TABLE IF NOT EXISTS public.tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  question_bank_id UUID REFERENCES public.question_banks(id) ON DELETE SET NULL,
  duration_minutes INTEGER NOT NULL,
  pass_percentage INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_banks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_bank_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tests ENABLE ROW LEVEL SECURITY;

-- Create policies (admin only for now - can be refined later)
CREATE POLICY "Allow all access to questions" ON public.questions FOR ALL USING (true);
CREATE POLICY "Allow all access to question_banks" ON public.question_banks FOR ALL USING (true);
CREATE POLICY "Allow all access to question_bank_items" ON public.question_bank_items FOR ALL USING (true);
CREATE POLICY "Allow all access to tests" ON public.tests FOR ALL USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_questions_updated_at
  BEFORE UPDATE ON public.questions
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_question_banks_updated_at
  BEFORE UPDATE ON public.question_banks
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_tests_updated_at
  BEFORE UPDATE ON public.tests
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to update question bank stats
CREATE OR REPLACE FUNCTION public.update_question_bank_stats()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.question_banks
  SET 
    total_questions = (
      SELECT COUNT(*) 
      FROM public.question_bank_items 
      WHERE question_bank_id = NEW.question_bank_id
    ),
    total_marks = (
      SELECT COALESCE(SUM(q.marks), 0)
      FROM public.question_bank_items qbi
      JOIN public.questions q ON q.id = qbi.question_id
      WHERE qbi.question_bank_id = NEW.question_bank_id
    ),
    categories = (
      SELECT COALESCE(jsonb_agg(DISTINCT q.category), '[]'::jsonb)
      FROM public.question_bank_items qbi
      JOIN public.questions q ON q.id = qbi.question_id
      WHERE qbi.question_bank_id = NEW.question_bank_id
    )
  WHERE id = NEW.question_bank_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to update bank stats
CREATE TRIGGER update_bank_stats_on_insert
  AFTER INSERT ON public.question_bank_items
  FOR EACH ROW
  EXECUTE FUNCTION public.update_question_bank_stats();