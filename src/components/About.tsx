import { useRef, useEffect, useState } from 'react';
import { Heart, Target, Star, Wrench } from 'lucide-react';

export default function About() {
  const [imageVisible, setImageVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [promiseVisible, setPromiseVisible] = useState(false);

  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const promiseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const imageObserver = imageRef.current
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setImageVisible(true);
              if (imageRef.current) imageObserver.unobserve(imageRef.current);
            }
          },
          { threshold: 0.1 }
        )
      : null;

    const textObserver = textRef.current
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setTextVisible(true);
              if (textRef.current) textObserver.unobserve(textRef.current);
            }
          },
          { threshold: 0.1 }
        )
      : null;

    const promiseObserver = promiseRef.current
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setPromiseVisible(true);
              if (promiseRef.current) promiseObserver.unobserve(promiseRef.current);
            }
          },
          { threshold: 0.1 }
        )
      : null;

    if (imageRef.current && imageObserver) imageObserver.observe(imageRef.current);
    if (textRef.current && textObserver) textObserver.observe(textRef.current);
    if (promiseRef.current && promiseObserver) promiseObserver.observe(promiseRef.current);

    return () => {
      if (imageObserver && imageRef.current) imageObserver.unobserve(imageRef.current);
      if (textObserver && textRef.current) textObserver.unobserve(textRef.current);
      if (promiseObserver && promiseRef.current) promiseObserver.unobserve(promiseRef.current);
    };
  }, []);

  return (
    <section id="about" className="py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal scroll-reveal-visible">
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-100 mb-4">
            Über <span className="text-orange-500">CARFIX</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto mb-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div
            ref={imageRef}
            className={`relative rounded-2xl overflow-hidden border border-neutral-800 group scroll-reveal-left ${
              imageVisible ? 'scroll-reveal-left-visible' : ''
            }`}
          >
            <img
              src="https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Mechaniker bei der Arbeit"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Auto Diagnose"
                  className="w-full h-32 object-cover rounded-lg border-2 border-neutral-700 hover:border-orange-500 transition-all transform hover:scale-105"
                />
                <img
                  src="https://images.pexels.com/photos/279949/pexels-photo-279949.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Fahrzeugwartung"
                  className="w-full h-32 object-cover rounded-lg border-2 border-neutral-700 hover:border-orange-500 transition-all transform hover:scale-105"
                />
              </div>
            </div>
          </div>
          <div
            ref={textRef}
            className={`space-y-6 scroll-reveal-right ${textVisible ? 'scroll-reveal-right-visible' : ''}`}
          >
            <p className="text-lg text-neutral-300 leading-relaxed">
              Willkommen bei CARFIX – Ihrer zuverlässigen Kfz-Servicestation und Handel
              im Herzen von Bad Lauterberg im Harz. Seit mehreren Jahren sind wir Ihr
              kompetenter Partner rund um Ihr Fahrzeug.
            </p>
            <p className="text-lg text-neutral-300 leading-relaxed">
              Mit modernster Diagnosetechnik, qualifizierten Fachkräften und einer
              Leidenschaft für Automobile sorgen wir dafür, dass Ihr Fahrzeug stets
              in bestem Zustand bleibt. Ob Wartung, Reparatur oder Fahrzeugpflege –
              bei uns ist Ihr Auto in den besten Händen.
            </p>
            <p className="text-lg text-neutral-300 leading-relaxed">
              Unsere regionale Verbundenheit und der persönliche Kontakt zu unseren
              Kunden zeichnen uns aus. Wir nehmen uns Zeit für Ihre Anliegen und
              beraten Sie ehrlich und transparent.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:hidden">
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-6 hover:border-orange-500/50 transition-all hover:scale-105">
              <Heart className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="text-lg font-semibold text-neutral-100 mb-2">Leidenschaft</h3>
              <p className="text-neutral-400 text-sm">
                Mit Herzblut und Begeisterung für jedes Fahrzeug
              </p>
            </div>
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-6 hover:border-orange-500/50 transition-all hover:scale-105">
              <Target className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="text-lg font-semibold text-neutral-100 mb-2">Präzision</h3>
              <p className="text-neutral-400 text-sm">
                Sorgfältige und exakte Arbeitsweise bei jedem Auftrag
              </p>
            </div>
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-6 hover:border-orange-500/50 transition-all hover:scale-105">
              <Star className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="text-lg font-semibold text-neutral-100 mb-2">Qualität</h3>
              <p className="text-neutral-400 text-sm">
                Hochwertige Ersatzteile und erstklassige Serviceleistungen
              </p>
            </div>
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-6 hover:border-orange-500/50 transition-all hover:scale-105">
              <Wrench className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="text-lg font-semibold text-neutral-100 mb-2">Expertise</h3>
              <p className="text-neutral-400 text-sm">
                Langjährige Erfahrung und kontinuierliche Weiterbildung
              </p>
            </div>
          </div>
        </div>

        <div
          ref={promiseRef}
          className={`bg-gradient-to-r from-orange-600/10 to-orange-400/10 border border-orange-500/20 rounded-2xl p-8 md:p-12 text-center scroll-reveal-scale ${
            promiseVisible ? 'scroll-reveal-scale-visible' : ''
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-neutral-100 mb-4">
            Unser Versprechen an Sie
          </h3>
          <p className="text-lg text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            Bei CARFIX steht Ihre Zufriedenheit an erster Stelle. Wir arbeiten mit
            Transparenz, Fairness und höchsten Qualitätsstandards, um Ihnen den besten
            Service für Ihr Fahrzeug zu bieten. Vertrauen Sie auf unsere Erfahrung und
            unsere Hingabe zu exzellenter Arbeit.
          </p>
        </div>
      </div>
    </section>
  );
}
