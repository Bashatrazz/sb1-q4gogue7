import { useRef, useEffect, useState } from 'react';
import {
  Wrench,
  Wind,
  CarFront,
  Shield,
  Sparkles,
  Sun,
  CircleDot,
  ScanSearch,
  Battery,
  Snowflake,
  Glasses
} from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Ölwechsel & Inspektionen',
    description: 'Regelmäßige Wartung für lange Lebensdauer Ihres Fahrzeugs'
  },
  {
    icon: Wind,
    title: 'Auspuffreparaturen & Austausch',
    description: 'Professionelle Reparatur und Austausch von Auspuffanlagen'
  },
  {
    icon: CarFront,
    title: 'Fahrwerksservice',
    description: 'Stoßdämpfer, Federn und komplette Fahrwerksüberprüfung'
  },
  {
    icon: Shield,
    title: 'Unterbodenschutz & Hohlraumversiegelung',
    description: 'Optimaler Schutz gegen Rost und Korrosion'
  },
  {
    icon: Sparkles,
    title: 'Fahrzeugaufbereitung',
    description: 'Innen- und Außenreinigung für perfekten Glanz'
  },
  {
    icon: Sun,
    title: 'TÜV-konforme Scheibentönung',
    description: 'Professionelle Tönung nach gesetzlichen Vorgaben'
  },
  {
    icon: CircleDot,
    title: 'Reifenservice & Einlagerung',
    description: 'Reifenwechsel, Montage und sichere Lagerung'
  },
  {
    icon: ScanSearch,
    title: 'Fehlerspeicher auslesen & Diagnose',
    description: 'Moderne Diagnosetechnik für alle Fahrzeugmarken'
  },
  {
    icon: Battery,
    title: 'Batterieprüfung & -wechsel',
    description: 'Professionelle Prüfung und Austausch von Fahrzeugbatterien'
  },
  {
    icon: Snowflake,
    title: 'Klimaservice & Desinfektion',
    description: 'Wartung, Befüllung und hygienische Reinigung der Klimaanlage'
  },
  {
    icon: Glasses,
    title: 'Glasreparatur & Scheibentausch',
    description: 'Steinschlagreparatur und professioneller Scheibenaustausch'
  }
];

export default function Services() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(services.length).fill(false));
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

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

    return () => {
      observers.forEach((observer, index) => {
        if (observer && itemRefs.current[index]) {
          observer.unobserve(itemRefs.current[index]!);
        }
      });
    };
  }, []);

  return (
    <section id="services" className="py-24 bg-neutral-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Werkstatt"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 scroll-reveal scroll-reveal-visible">
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-100 mb-4">
            Unsere <span className="text-orange-500">Leistungen</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            Von der regelmäßigen Wartung bis zur kompletten Fahrzeugaufbereitung –
            wir sind Ihr zuverlässiger Partner für alle Kfz-Services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const animationClass = index % 3 === 0
              ? 'scroll-reveal-left'
              : index % 3 === 1
              ? 'scroll-reveal'
              : 'scroll-reveal-right';
            const visibleClass = index % 3 === 0
              ? 'scroll-reveal-left-visible'
              : index % 3 === 1
              ? 'scroll-reveal-visible'
              : 'scroll-reveal-right-visible';

            return (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                className={`group bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-orange-500 transition-all duration-300 hover:shadow-xl hover:shadow-orange-900/20 hover:-translate-y-1 ${animationClass} ${visibleItems[index] ? visibleClass : ''}`}
                style={{ animationDelay: `${(index % 3) * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-500 rounded-lg flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-neutral-100 mb-2 group-hover:text-orange-500 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center scroll-reveal-scale scroll-reveal-scale-visible animation-delay-400">
          <a
            href="tel:017673893627"
            className="inline-flex items-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all transform hover:scale-105 font-semibold text-lg shadow-lg"
          >
            <span>Jetzt beraten lassen</span>
          </a>
        </div>
      </div>
    </section>
  );
}
