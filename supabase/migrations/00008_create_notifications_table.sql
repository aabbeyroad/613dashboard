CREATE TYPE notification_channel AS ENUM ('in_app', 'kakao', 'both');
CREATE TYPE notification_type AS ENUM (
  'task_assigned', 'task_due_soon', 'event_reminder', 'chore_assigned',
  'shopping_added', 'budget_warning', 'homework_due', 'family_invite', 'system'
);

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type notification_type NOT NULL,
  channel notification_channel NOT NULL DEFAULT 'in_app',
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  data JSONB,
  is_read BOOLEAN NOT NULL DEFAULT false,
  read_at TIMESTAMPTZ,
  kakao_sent BOOLEAN NOT NULL DEFAULT false,
  kakao_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_notifications_recipient ON notifications(recipient_id, is_read, created_at DESC);
CREATE INDEX idx_notifications_family ON notifications(family_id, created_at DESC);
