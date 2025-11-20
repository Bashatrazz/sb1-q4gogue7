import { useState } from 'react';
import { Calendar, Clock, Phone, Mail, User, Wrench, X } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const services = [
  'Ölwechsel & Inspektionen',
  'Auspuffreparaturen & Austausch',
  'Fahrwerksservice',
  'Unterbodenschutz & Hohlraumversiegelung',
  'Fahrzeugaufbereitung',
  'TÜV-konforme Scheibentönung',
  'Reifenservice & Einlagerung',
  'Fehlerspeicher auslesen & Diagnose',
  'Batterieprüfung & -wechsel',
  'Klimaservice & Desinfektion',
  'Glasreparatur & Scheibentausch'
];

const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00'
];

interface BookingCalendarProps {
  onClose: () => void;
}

export default function BookingCalendar({ onClose }: BookingCalendarProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const appointmentData = {
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        appointment_date: formData.date,
        appointment_time: formData.time,
        service_type: formData.service,
        message: formData.message,
        status: 'pending'
      };

      const { error } = await supabase.from('appointments').insert([appointmentData]);

      if (error) throw error;

      const emailUrl = `${supabaseUrl}/functions/v1/send-appointment-email`;
      await fetch(emailUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify(appointmentData),
      });

      setSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Fehler beim Speichern:', error);
      alert('Es gab einen Fehler. Bitte rufen Sie uns an: 0176 73893627');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-neutral-900 border-b border-neutral-800 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-neutral-100">
              Termin <span className="text-orange-500">vereinbaren</span>
            </h2>
            <p className="text-neutral-400 mt-1">
              Wählen Sie Ihren Wunschtermin für Ihren Service
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-orange-500 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
        </div>

        {submitted ? (
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-100 mb-4">
              Termin erfolgreich angefragt!
            </h3>
            <p className="text-neutral-400 text-lg">
              Wir werden uns in Kürze bei Ihnen melden, um den Termin zu bestätigen.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-neutral-300 mb-2 font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-orange-500" />
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="Ihr vollständiger Name"
                />
              </div>

              <div>
                <label className="block text-neutral-300 mb-2 font-medium flex items-center gap-2">
                  <Phone className="w-4 h-4 text-orange-500" />
                  Telefon
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="0176 12345678"
                />
              </div>

              <div>
                <label className="block text-neutral-300 mb-2 font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-orange-500" />
                  E-Mail
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="ihre@email.de"
                />
              </div>

              <div>
                <label className="block text-neutral-300 mb-2 font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  Datum
                </label>
                <input
                  type="date"
                  required
                  min={today}
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 mb-2 font-medium flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500" />
                Uhrzeit
              </label>
              <div className="grid grid-cols-5 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setFormData({ ...formData, time: slot })}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      formData.time === slot
                        ? 'bg-orange-600 text-white border-orange-600'
                        : 'bg-neutral-950 text-neutral-300 border border-neutral-800 hover:border-orange-500'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 mb-2 font-medium flex items-center gap-2">
                <Wrench className="w-4 h-4 text-orange-500" />
                Service
              </label>
              <select
                required
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors"
              >
                <option value="">Bitte wählen Sie einen Service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-neutral-300 mb-2 font-medium">
                Nachricht (optional)
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                placeholder="Beschreiben Sie Ihr Anliegen oder besondere Wünsche..."
              ></textarea>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-4 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-lg transition-colors font-semibold"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Wird gesendet...' : 'Termin anfragen'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
