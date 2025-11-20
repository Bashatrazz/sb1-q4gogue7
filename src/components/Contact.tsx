import { useState } from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const openingHours = [
    { day: 'Montag', hours: '08:00 – 18:00 Uhr' },
    { day: 'Dienstag', hours: '08:00 – 18:00 Uhr' },
    { day: 'Mittwoch', hours: '08:00 – 18:00 Uhr' },
    { day: 'Donnerstag', hours: '08:00 – 18:00 Uhr' },
    { day: 'Freitag', hours: '08:00 – 18:00 Uhr' },
    { day: 'Samstag', hours: '08:00 – 18:00 Uhr' },
    { day: 'Sonntag', hours: 'Geschlossen', closed: true }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const emailUrl = `${supabaseUrl}/functions/v1/send-contact-email`;
      const response = await fetch(emailUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitted(true);
      setFormData({ name: '', contact: '', message: '' });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Fehler beim Senden:', error);
      alert('Es gab einen Fehler. Bitte rufen Sie uns an: 0176 73893627');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal scroll-reveal-visible">
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-100 mb-4">
            Kontakt & <span className="text-orange-500">Anfahrt</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            Besuchen Sie uns in Bad Lauterberg oder kontaktieren Sie uns telefonisch
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8 scroll-reveal-left scroll-reveal-left-visible">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 hover:border-orange-500/50 transition-all hover:scale-105">
              <h3 className="text-2xl font-bold text-neutral-100 mb-6 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-orange-500" />
                Adresse
              </h3>
              <div className="space-y-2 text-neutral-300">
                <p className="text-lg font-semibold">CARFIX – Kfz-Servicestation und Handel</p>
                <p>Scharzfelder Str. 65</p>
                <p>37431 Bad Lauterberg im Harz</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Scharzfelder+Str.+65,+37431+Bad+Lauterberg+im+Harz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors font-medium"
              >
                Route planen
              </a>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 hover:border-orange-500/50 transition-all hover:scale-105">
              <h3 className="text-2xl font-bold text-neutral-100 mb-6 flex items-center gap-3">
                <Phone className="w-6 h-6 text-orange-500" />
                Telefon
              </h3>
              <a
                href="tel:017673893627"
                className="text-2xl font-semibold text-orange-500 hover:text-orange-400 transition-colors"
              >
                0176 73893627
              </a>
              <p className="text-neutral-400 mt-2">
                Rufen Sie uns an – wir beraten Sie gerne!
              </p>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 hover:border-orange-500/50 transition-all hover:scale-105">
              <h3 className="text-2xl font-bold text-neutral-100 mb-6 flex items-center gap-3">
                <Clock className="w-6 h-6 text-orange-500" />
                Öffnungszeiten
              </h3>
              <div className="space-y-3">
                {openingHours.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-neutral-800 last:border-0"
                  >
                    <span className="text-neutral-300 font-medium">{item.day}</span>
                    <span className={item.closed ? 'text-red-400' : 'text-neutral-400'}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8 scroll-reveal-right scroll-reveal-right-visible animation-delay-200">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 h-full">
              <h3 className="text-2xl font-bold text-neutral-100 mb-6 flex items-center gap-3">
                <Mail className="w-6 h-6 text-orange-500" />
                Nachricht senden
              </h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-green-500" />
                  </div>
                  <h4 className="text-xl font-bold text-neutral-100 mb-2">
                    Nachricht gesendet!
                  </h4>
                  <p className="text-neutral-400">
                    Wir melden uns in Kürze bei Ihnen.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-neutral-300 mb-2 font-medium">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="Ihr Name"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-300 mb-2 font-medium">
                      Telefon oder E-Mail
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="Ihre Kontaktdaten"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-300 mb-2 font-medium">
                      Nachricht
                    </label>
                    <textarea
                      rows={6}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-100 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                      placeholder="Beschreiben Sie Ihr Anliegen..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all transform hover:scale-105 font-semibold text-lg shadow-lg shadow-orange-600/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Wird gesendet...' : 'Nachricht senden'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-xl overflow-hidden border border-neutral-800 h-96 scroll-reveal-scale scroll-reveal-scale-visible animation-delay-400">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.123456789!2d10.4844!3d51.6344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a4f0123456789a%3A0x123456789abcdef!2sScharzfelder%20Str.%2065%2C%2037431%20Bad%20Lauterberg%20im%20Harz!5e0!3m2!1sde!2sde!4v1234567890123!5m2!1sde!2sde"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
