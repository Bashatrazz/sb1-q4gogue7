import { useRef, useEffect, useState } from 'react';
import { CheckCircle, Clock, Award, Gauge, Users, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    title: 'Schnelle Terminvergabe',
    description: 'Flexible Terminplanung und kurze Wartezeiten für Ihren Service'
  },
  {
    icon: Award,
    title: 'Langjährige Erfahrung',
    description: 'Mehrjährige Expertise in der Kfz-Branche'
  },
  {
    icon: CheckCircle,
    title: 'Faire Preise',
    description: 'Transparente Kostenvoranschläge und faire Stundenverrechnungssätze'
  },
  {
    icon: Gauge,
    title: 'Moderne Diagnosegeräte',
    description: 'Einsatz neuester Technologie für präzise Fahrzeugdiagnose'
  },
  {
    icon: Users,
    title: 'Persönliche Betreuung',
    description: 'Individuelle Beratung und direkter Kontakt zu unseren Fachleuten'
  },
  {
    icon: Shield,
    title: 'Qualitätsgarantie',
    description: 'Hochwertige Ersatzteile und sorgfältige Arbeitsausführung'
  }
];

export default function WhyCarfix() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(benefits.length).fill(false));
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [ctaVisible, setCtaVisible] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => {
              const newState = [...prev];
              newState[index] = true;
              return newState;
            });
            observer.unobserve(ref);
          }
        },
        { threshold: 0.1, rootMargin: '0px' }
      );

      observer.observe(ref);
      return observer;
    });

    const ctaObserver = ctaRef.current
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setCtaVisible(true);
              if (ctaRef.current) ctaObserver.unobserve(ctaRef.current);
            }
          },
          { threshold: 0.1 }
        )
      : null;

    if (ctaRef.current && ctaObserver) {
      ctaObserver.observe(ctaRef.current);
    }

    return () => {
      observers.forEach((observer, index) => {
        if (observer && itemRefs.current[index]) {
          observer.unobserve(itemRefs.current[index]!);
        }
      });
      if (ctaObserver && ctaRef.current) {
        ctaObserver.unobserve(ctaRef.current);
      }
    };
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <img
          src="https://images.pexels.com/photos/279949/pexels-photo-279949.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Werkstatt"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 scroll-reveal scroll-reveal-visible">
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-100 mb-4">
            Warum <span className="text-orange-500">CARFIX</span>?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            Ihr Auto verdient die beste Pflege – entdecken Sie, was uns besonders macht
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const animationClass = index % 2 === 0 ? 'scroll-reveal-left' : 'scroll-reveal-right';
            const visibleClass = index % 2 === 0 ? 'scroll-reveal-left-visible' : 'scroll-reveal-right-visible';

            return (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                className={`relative group ${animationClass} ${visibleItems[index] ? visibleClass : ''}`}
                style={{ animationDelay: `${(index % 3) * 0.15}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-orange-400/20 rounded-xl blur-xl group-hover:blur-2xl transition-all opacity-0 group-hover:opacity-100"></div>
                <div className="relative bg-neutral-900 border border-neutral-800 rounded-xl p-8 hover:border-orange-500/50 transition-all duration-300 h-full hover:scale-105">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-orange-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all shadow-lg shadow-orange-900/50">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-100 mb-3 group-hover:text-orange-500 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-neutral-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div
          ref={ctaRef}
          className={`mt-16 bg-neutral-900 border border-neutral-800 rounded-2xl p-8 md:p-12 scroll-reveal-scale ${
            ctaVisible ? 'scroll-reveal-scale-visible' : ''
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-neutral-100 mb-4">
                Bereit für erstklassigen Service?
              </h3>
              <p className="text-neutral-400 text-lg leading-relaxed">
                Vereinbaren Sie noch heute einen Termin und erleben Sie,
                warum unsere Kunden uns vertrauen. Wir freuen uns darauf,
                auch Ihr Fahrzeug optimal zu betreuen.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href="tel:017673893627"
                className="flex items-center justify-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all transform hover:scale-105 font-semibold text-lg shadow-lg shadow-orange-600/50 hover:shadow-orange-600/70"
              >
                <span>0176 73893627</span>
              </a>
              <div className="text-center text-neutral-500">
                Mo–Sa: 08:00–18:00 Uhr
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
