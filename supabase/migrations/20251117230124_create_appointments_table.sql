/*
  # Terminbuchungssystem für CARFIX

  1. Neue Tabellen
    - `appointments`
      - `id` (uuid, primary key) - Eindeutige Termin-ID
      - `customer_name` (text) - Name des Kunden
      - `customer_email` (text) - E-Mail des Kunden
      - `customer_phone` (text) - Telefonnummer des Kunden
      - `appointment_date` (date) - Datum des Termins
      - `appointment_time` (text) - Uhrzeit des Termins
      - `service_type` (text) - Art des Services
      - `message` (text) - Zusätzliche Nachricht/Anmerkungen
      - `status` (text) - Status des Termins (pending, confirmed, cancelled)
      - `created_at` (timestamptz) - Zeitstempel der Erstellung

  2. Sicherheit
    - RLS auf `appointments` Tabelle aktiviert
    - Policy für öffentliche Inserts (Kunden können Termine buchen)
    - Policy für authentifizierte Benutzer zum Lesen (für zukünftige Admin-Funktionen)
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  appointment_date date NOT NULL,
  appointment_time text NOT NULL,
  service_type text NOT NULL,
  message text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create appointments"
  ON appointments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view appointments"
  ON appointments
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update appointments"
  ON appointments
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
