import { MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-3xl font-bold mb-4">
              <span className="text-orange-500">CAR</span>
              <span className="text-neutral-200">FIX</span>
            </div>
            <p className="text-neutral-400 mb-4">
              Kfz-Servicestation und Handel
            </p>
            <p className="text-neutral-500 text-sm">
              Ihr zuverlässiger Partner für professionellen Kfz-Service in Bad Lauterberg im Harz
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-neutral-100 mb-4">Kontakt</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-neutral-400">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p>Scharzfelder Str. 65</p>
                  <p>37431 Bad Lauterberg im Harz</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-neutral-400">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <a href="tel:017673893627" className="hover:text-orange-500 transition-colors">
                  0176 73893627
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-neutral-100 mb-4">Öffnungszeiten</h3>
            <div className="space-y-2 text-neutral-400">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <div>
                  <p>Mo–Sa: 08:00–18:00 Uhr</p>
                  <p>Sonntag: Geschlossen</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-500 text-sm text-center md:text-left">
              © {currentYear} CODIQ. Alle Rechte vorbehalten.
            </p>
            <div className="flex gap-6 text-sm">
              <button className="text-neutral-400 hover:text-orange-500 transition-colors">
                Impressum
              </button>
              <button className="text-neutral-400 hover:text-orange-500 transition-colors">
                Datenschutz
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
