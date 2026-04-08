-- 핵심 헬퍼 함수
CREATE OR REPLACE FUNCTION get_user_family_id()
RETURNS UUID AS $$
  SELECT family_id FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- 모든 테이블 RLS 활성화
ALTER TABLE families ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE finance_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE fixed_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE children ENABLE ROW LEVEL SECURITY;
ALTER TABLE academy_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE homework ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE chore_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE chore_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE chore_rotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE member_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE pickup_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE medical_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_contacts ENABLE ROW LEVEL SECURITY;

-- families policies
CREATE POLICY "families_select" ON families FOR SELECT USING (id = get_user_family_id());
CREATE POLICY "families_insert" ON families FOR INSERT WITH CHECK (true);
CREATE POLICY "families_update" ON families FOR UPDATE USING (id = get_user_family_id());

-- profiles policies
CREATE POLICY "profiles_select" ON profiles FOR SELECT USING (family_id = get_user_family_id() OR id = auth.uid());
CREATE POLICY "profiles_insert" ON profiles FOR INSERT WITH CHECK (id = auth.uid());
CREATE POLICY "profiles_update" ON profiles FOR UPDATE USING (id = auth.uid());

-- invitations policies
CREATE POLICY "invitations_select" ON invitations FOR SELECT USING (family_id = get_user_family_id());
CREATE POLICY "invitations_insert" ON invitations FOR INSERT WITH CHECK (family_id = get_user_family_id());
-- Also allow anyone to read an invitation by code (for join flow)
CREATE POLICY "invitations_select_by_code" ON invitations FOR SELECT USING (true);

-- notifications policies (own only)
CREATE POLICY "notifications_select" ON notifications FOR SELECT USING (recipient_id = auth.uid());
CREATE POLICY "notifications_insert" ON notifications FOR INSERT WITH CHECK (family_id = get_user_family_id());
CREATE POLICY "notifications_update" ON notifications FOR UPDATE USING (recipient_id = auth.uid());

-- Standard family_id-based policies for all module tables
-- Using a DO block to reduce repetition
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOR tbl IN SELECT unnest(ARRAY[
    'finance_categories', 'transactions', 'budgets', 'fixed_costs',
    'events', 'tasks', 'task_comments', 'children',
    'academy_schedules', 'homework', 'shopping_lists', 'shopping_items',
    'chore_templates', 'chore_assignments', 'chore_rotations',
    'member_details', 'pickup_schedules', 'inventory_items',
    'meal_plans', 'medical_records', 'documents',
    'vehicles', 'vehicle_logs', 'emergency_contacts'
  ])
  LOOP
    EXECUTE format('CREATE POLICY %I ON %I FOR SELECT USING (family_id = get_user_family_id())', tbl || '_select', tbl);
    EXECUTE format('CREATE POLICY %I ON %I FOR INSERT WITH CHECK (family_id = get_user_family_id())', tbl || '_insert', tbl);
    EXECUTE format('CREATE POLICY %I ON %I FOR UPDATE USING (family_id = get_user_family_id())', tbl || '_update', tbl);
    EXECUTE format('CREATE POLICY %I ON %I FOR DELETE USING (family_id = get_user_family_id())', tbl || '_delete', tbl);
  END LOOP;
END $$;

-- event_participants uses event's family_id via join
CREATE POLICY "event_participants_select" ON event_participants FOR SELECT
  USING (EXISTS (SELECT 1 FROM events WHERE events.id = event_participants.event_id AND events.family_id = get_user_family_id()));
CREATE POLICY "event_participants_insert" ON event_participants FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM events WHERE events.id = event_participants.event_id AND events.family_id = get_user_family_id()));
CREATE POLICY "event_participants_delete" ON event_participants FOR DELETE
  USING (EXISTS (SELECT 1 FROM events WHERE events.id = event_participants.event_id AND events.family_id = get_user_family_id()));
