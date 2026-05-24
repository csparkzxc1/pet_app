-- Pet App Initial Schema

-- 캐릭터 프로필
CREATE TABLE pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users NOT NULL UNIQUE,
  name TEXT NOT NULL,
  current_outfit TEXT DEFAULT 'none',
  current_hat TEXT DEFAULT 'none',
  currency INTEGER DEFAULT 0,
  happiness INTEGER DEFAULT 50,
  energy INTEGER DEFAULT 50,
  hunger INTEGER DEFAULT 50,
  level INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 일별 걸음수
CREATE TABLE daily_steps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users NOT NULL,
  date DATE NOT NULL,
  steps INTEGER NOT NULL DEFAULT 0,
  goal_reached BOOLEAN DEFAULT FALSE,
  bonus_reached BOOLEAN DEFAULT FALSE,
  currency_earned INTEGER DEFAULT 0,
  UNIQUE(user_id, date)
);

-- 기분 일기
CREATE TABLE mood_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users NOT NULL,
  date DATE NOT NULL,
  mood TEXT NOT NULL CHECK (mood IN ('happy', 'calm', 'sad', 'angry', 'tired')),
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- 보유 아이템
CREATE TABLE owned_items (
  user_id UUID REFERENCES auth.users NOT NULL,
  item_id TEXT NOT NULL,
  item_type TEXT NOT NULL CHECK (item_type IN ('outfit', 'hat')),
  unlocked_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, item_id)
);

-- 도감 진행
CREATE TABLE collection_progress (
  user_id UUID REFERENCES auth.users NOT NULL,
  category TEXT NOT NULL,
  item_id TEXT NOT NULL,
  discovered_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, category, item_id)
);

-- 연속 출석
CREATE TABLE streaks (
  user_id UUID REFERENCES auth.users PRIMARY KEY,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_check_in DATE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE mood_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE owned_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE streaks ENABLE ROW LEVEL SECURITY;

-- RLS Policies: pets
CREATE POLICY "Users can view own pet"
  ON pets FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pet"
  ON pets FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pet"
  ON pets FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies: daily_steps
CREATE POLICY "Users can view own steps"
  ON daily_steps FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own steps"
  ON daily_steps FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own steps"
  ON daily_steps FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies: mood_entries
CREATE POLICY "Users can view own moods"
  ON mood_entries FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own moods"
  ON mood_entries FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own moods"
  ON mood_entries FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies: owned_items
CREATE POLICY "Users can view own items"
  ON owned_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own items"
  ON owned_items FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies: collection_progress
CREATE POLICY "Users can view own collection"
  ON collection_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own collection"
  ON collection_progress FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies: streaks
CREATE POLICY "Users can view own streak"
  ON streaks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own streak"
  ON streaks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own streak"
  ON streaks FOR UPDATE USING (auth.uid() = user_id);

-- SECURITY DEFINER function to create pet + streak atomically
CREATE OR REPLACE FUNCTION create_pet(pet_name TEXT)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_pet_id UUID;
BEGIN
  INSERT INTO pets (user_id, name)
  VALUES (auth.uid(), pet_name)
  RETURNING id INTO new_pet_id;

  INSERT INTO streaks (user_id) VALUES (auth.uid());

  RETURN new_pet_id;
END;
$$;
