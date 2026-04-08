CREATE TYPE chore_frequency AS ENUM ('daily', 'every_other_day', 'weekly', 'biweekly', 'monthly');

CREATE TABLE chore_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  frequency chore_frequency NOT NULL DEFAULT 'daily',
  estimated_minutes INT,
  room_or_area TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_chore_templates_family ON chore_templates(family_id);
CREATE TRIGGER update_chore_templates_updated_at BEFORE UPDATE ON chore_templates FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TABLE chore_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id UUID NOT NULL REFERENCES chore_templates(id) ON DELETE CASCADE,
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  assigned_to UUID NOT NULL REFERENCES profiles(id),
  assigned_date DATE NOT NULL,
  is_completed BOOLEAN NOT NULL DEFAULT false,
  completed_at TIMESTAMPTZ,
  skipped BOOLEAN NOT NULL DEFAULT false,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_chore_assignments_family_date ON chore_assignments(family_id, assigned_date);
CREATE INDEX idx_chore_assignments_assigned ON chore_assignments(assigned_to, assigned_date);
CREATE INDEX idx_chore_assignments_template ON chore_assignments(template_id);

CREATE TABLE chore_rotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id UUID NOT NULL REFERENCES chore_templates(id) ON DELETE CASCADE,
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  rotation_order INT NOT NULL,
  UNIQUE(template_id, profile_id)
);
CREATE INDEX idx_chore_rotations_template ON chore_rotations(template_id);
