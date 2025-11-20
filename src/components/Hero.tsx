import { useState, useEffect } from 'react';
import { Phone, Calendar, ChevronDown } from 'lucide-react';
import BookingCalendar from './BookingCalendar';

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <>{count}</>;
}

export default function Hero() {
  const [showBooking, setShowBooking] = useState(false);

  const scrollToContact = () => {
    setShowBooking(true);
  };

  return (
    <>
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://i.imgur.com/CMBnihH.jpeg"
            alt="Kfz Werkstatt"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-950/95 via-neutral-900/90 to-neutral-950/95"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-900/30 via-transparent to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="mb-8 animate-fade-in">
            <div className="inline-block mb-6">
              <div className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-2">
                <span className="text-orange-500">CAR</span>
                <span className="text-neutral-100">FIX</span>
              </div>
              <div className="h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-100 mb-6 animate-slide-up">
            Ihr Partner rund ums Fahrzeug
          </h1>

          <p className="text-xl sm:text-2xl text-neutral-400 mb-4 animate-slide-up animation-delay-100">
            Kfz-Servicestation und Handel
          </p>

          <p className="text-lg text-neutral-500 mb-12 max-w-2xl mx-auto animate-slide-up animation-delay-200">
            Professioneller Service für Ihr Auto in Bad Lauterberg im Harz
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up animation-delay-300">
            <a
              href="tel:017673893627"
              className="group flex items-center gap-3 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all transform hover:scale-105 font-semibold text-lg shadow-lg shadow-orange-900/50"
            >
              <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>0176 73893627</span>
            </a>

            <button
              onClick={scrollToContact}
              className="group flex items-center gap-3 px-8 py-4 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-lg transition-all transform hover:scale-105 font-semibold text-lg border border-neutral-700"
            >
              <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Termin vereinbaren</span>
            </button>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in animation-delay-400">
            <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-lg p-6 hover:border-orange-500/50 transition-colors">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                <CountUp end={5} />+
              </div>
              <div className="text-neutral-400">Jahre Erfahrung</div>
            </div>
            <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-lg p-6 hover:border-orange-500/50 transition-colors">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                <CountUp end={500} />+
              </div>
              <div className="text-neutral-400">Zufriedene Kunden</div>
            </div>
            <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-lg p-6 hover:border-orange-500/50 transition-colors">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                <CountUp end={24} />h
              </div>
              <div className="text-neutral-400">Rückruf-Service</div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 text-neutral-600" />
          </div>
        </div>
      </section>

      {showBooking && <BookingCalendar onClose={() => setShowBooking(false)} />}
    </>
  );
}
