CREATE TABLE public.provider_profiles (
  user_id uuid PRIMARY KEY,
  email text NOT NULL DEFAULT '',
  full_name text NOT NULL DEFAULT '',
  company_name text,
  phone text,
  onboarding_step smallint NOT NULL DEFAULT 0,
  profile_complete boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.provider_profiles TO authenticated;
GRANT ALL ON public.provider_profiles TO service_role;
ALTER TABLE public.provider_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their profile" ON public.provider_profiles FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Providers can create their profile" ON public.provider_profiles FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Providers can update their profile" ON public.provider_profiles FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE TABLE public.provider_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  title text NOT NULL,
  category text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  price_from numeric(10,2),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.provider_services TO authenticated;
GRANT ALL ON public.provider_services TO service_role;
ALTER TABLE public.provider_services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their services" ON public.provider_services FOR SELECT TO authenticated USING (provider_id = auth.uid());
CREATE POLICY "Providers can create their services" ON public.provider_services FOR INSERT TO authenticated WITH CHECK (provider_id = auth.uid());
CREATE POLICY "Providers can update their services" ON public.provider_services FOR UPDATE TO authenticated USING (provider_id = auth.uid()) WITH CHECK (provider_id = auth.uid());
CREATE POLICY "Providers can delete their services" ON public.provider_services FOR DELETE TO authenticated USING (provider_id = auth.uid());

CREATE TABLE public.provider_service_areas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  city text NOT NULL,
  postcode text NOT NULL DEFAULT '',
  travel_radius integer NOT NULL DEFAULT 10,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.provider_service_areas TO authenticated;
GRANT ALL ON public.provider_service_areas TO service_role;
ALTER TABLE public.provider_service_areas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their service areas" ON public.provider_service_areas FOR SELECT TO authenticated USING (provider_id = auth.uid());
CREATE POLICY "Providers can create their service areas" ON public.provider_service_areas FOR INSERT TO authenticated WITH CHECK (provider_id = auth.uid());
CREATE POLICY "Providers can update their service areas" ON public.provider_service_areas FOR UPDATE TO authenticated USING (provider_id = auth.uid()) WITH CHECK (provider_id = auth.uid());
CREATE POLICY "Providers can delete their service areas" ON public.provider_service_areas FOR DELETE TO authenticated USING (provider_id = auth.uid());

CREATE TABLE public.provider_working_hours (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  weekday smallint NOT NULL,
  is_available boolean NOT NULL DEFAULT true,
  starts_at time,
  ends_at time,
  notice_hours integer NOT NULL DEFAULT 24,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider_id, weekday)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.provider_working_hours TO authenticated;
GRANT ALL ON public.provider_working_hours TO service_role;
ALTER TABLE public.provider_working_hours ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their working hours" ON public.provider_working_hours FOR SELECT TO authenticated USING (provider_id = auth.uid());
CREATE POLICY "Providers can create their working hours" ON public.provider_working_hours FOR INSERT TO authenticated WITH CHECK (provider_id = auth.uid());
CREATE POLICY "Providers can update their working hours" ON public.provider_working_hours FOR UPDATE TO authenticated USING (provider_id = auth.uid()) WITH CHECK (provider_id = auth.uid());
CREATE POLICY "Providers can delete their working hours" ON public.provider_working_hours FOR DELETE TO authenticated USING (provider_id = auth.uid());

CREATE TABLE public.provider_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  customer_name text NOT NULL DEFAULT 'Customer',
  service_name text NOT NULL DEFAULT '',
  booking_at timestamptz,
  service_address text NOT NULL DEFAULT '',
  quoted_amount numeric(10,2),
  status text NOT NULL DEFAULT 'requested',
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE (status) ON public.provider_bookings TO authenticated;
GRANT ALL ON public.provider_bookings TO service_role;
ALTER TABLE public.provider_bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their bookings" ON public.provider_bookings FOR SELECT TO authenticated USING (provider_id = auth.uid());
CREATE POLICY "Providers can update their booking status" ON public.provider_bookings FOR UPDATE TO authenticated USING (provider_id = auth.uid()) WITH CHECK (provider_id = auth.uid());

CREATE TABLE public.provider_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  customer_name text NOT NULL DEFAULT 'Customer',
  service_name text NOT NULL DEFAULT '',
  rating smallint NOT NULL,
  review_text text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT provider_reviews_rating_range CHECK (rating BETWEEN 1 AND 5)
);
GRANT SELECT ON public.provider_reviews TO authenticated;
GRANT ALL ON public.provider_reviews TO service_role;
ALTER TABLE public.provider_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their reviews" ON public.provider_reviews FOR SELECT TO authenticated USING (provider_id = auth.uid());

CREATE TABLE public.provider_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  conversation_key text NOT NULL,
  customer_name text NOT NULL DEFAULT 'Customer',
  message_text text NOT NULL,
  direction text NOT NULL DEFAULT 'from_provider',
  sent_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT provider_messages_direction_allowed CHECK (direction IN ('from_provider', 'from_customer'))
);
GRANT SELECT, INSERT ON public.provider_messages TO authenticated;
GRANT ALL ON public.provider_messages TO service_role;
ALTER TABLE public.provider_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their messages" ON public.provider_messages FOR SELECT TO authenticated USING (provider_id = auth.uid());
CREATE POLICY "Providers can send messages" ON public.provider_messages FOR INSERT TO authenticated WITH CHECK (provider_id = auth.uid() AND direction = 'from_provider');

CREATE TABLE public.provider_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  booking_id uuid,
  service_name text NOT NULL DEFAULT '',
  amount numeric(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  paid_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.provider_payments TO authenticated;
GRANT ALL ON public.provider_payments TO service_role;
ALTER TABLE public.provider_payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their payments" ON public.provider_payments FOR SELECT TO authenticated USING (provider_id = auth.uid());

CREATE TABLE public.provider_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  read_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE (read_at) ON public.provider_notifications TO authenticated;
GRANT ALL ON public.provider_notifications TO service_role;
ALTER TABLE public.provider_notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their notifications" ON public.provider_notifications FOR SELECT TO authenticated USING (provider_id = auth.uid());
CREATE POLICY "Providers can mark their notifications read" ON public.provider_notifications FOR UPDATE TO authenticated USING (provider_id = auth.uid()) WITH CHECK (provider_id = auth.uid());

CREATE TABLE public.provider_company_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL,
  document_type text NOT NULL DEFAULT 'certificate',
  file_name text NOT NULL,
  file_path text NOT NULL,
  review_status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.provider_company_documents TO authenticated;
GRANT ALL ON public.provider_company_documents TO service_role;
ALTER TABLE public.provider_company_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Providers can read their documents" ON public.provider_company_documents FOR SELECT TO authenticated USING (provider_id = auth.uid());
CREATE POLICY "Providers can add their documents" ON public.provider_company_documents FOR INSERT TO authenticated WITH CHECK (provider_id = auth.uid());
CREATE POLICY "Providers can update their documents" ON public.provider_company_documents FOR UPDATE TO authenticated USING (provider_id = auth.uid()) WITH CHECK (provider_id = auth.uid());
CREATE POLICY "Providers can delete their documents" ON public.provider_company_documents FOR DELETE TO authenticated USING (provider_id = auth.uid());

CREATE POLICY "Providers can read their private files" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'provider-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Providers can upload their private files" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'provider-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Providers can update their private files" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'provider-documents' AND (storage.foldername(name))[1] = auth.uid()::text) WITH CHECK (bucket_id = 'provider-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Providers can delete their private files" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'provider-documents' AND (storage.foldername(name))[1] = auth.uid()::text);