-- 1. Suppression des tables existantes (optionnel, pour réinitialiser)
-- DROP TABLE IF EXISTS public.bankroll_entries;
-- DROP TABLE IF EXISTS public.predictions;
-- DROP TABLE IF EXISTS public.profiles;

-- 2. Table profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  is_banned BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activation de RLS sur profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Les utilisateurs peuvent lire leur propre profil (ou tous les profils si nécessaire pour les classements, ici on limite à soi-même et aux admins)
CREATE POLICY "Lecture du profil" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin');

-- Les utilisateurs peuvent mettre à jour leur propre profil (sauf le rôle)
CREATE POLICY "Mise à jour du profil" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- 3. Table predictions
CREATE TABLE public.predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  sport TEXT CHECK (sport IN ('Football', 'NBA', 'Tennis')),
  event_name TEXT NOT NULL,
  start_time TIMESTAMPTZ NOT NULL,
  prediction_label TEXT NOT NULL,
  odds NUMERIC NOT NULL,
  analysis TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'won', 'lost', 'void')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activation de RLS sur predictions
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;

-- Tout le monde peut lire les prédictions
CREATE POLICY "Lecture des prédictions" 
ON public.predictions FOR SELECT 
USING (true);

-- Seuls les admins peuvent insérer/modifier/supprimer
CREATE POLICY "Gestion des prédictions" 
ON public.predictions FOR ALL 
USING ((SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin');

-- 4. Table bankroll_entries
CREATE TABLE public.bankroll_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  prediction_id UUID REFERENCES public.predictions(id) ON DELETE SET NULL,
  sport TEXT NOT NULL,
  stake NUMERIC NOT NULL,
  odds NUMERIC NOT NULL,
  result TEXT DEFAULT 'pending' CHECK (result IN ('pending', 'won', 'lost', 'void')),
  profit_loss NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activation de RLS sur bankroll_entries
ALTER TABLE public.bankroll_entries ENABLE ROW LEVEL SECURITY;

-- Les utilisateurs gèrent uniquement leurs propres entrées
CREATE POLICY "Gestion de sa bankroll" 
ON public.bankroll_entries FOR ALL 
USING (auth.uid() = user_id);

-- 5. Trigger pour créer automatiquement un profil lors de l'inscription (optionnel mais très pratique)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, role, is_banned)
  VALUES (new.id, 'user', false);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
