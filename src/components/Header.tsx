import { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkBusinessHours = () => {
      const now = new Date();
      const day = now.getDay();
      const hours = now.getHours();

      if (day === 0) {
        setIsOpen(false);
      } else {
        setIsOpen(hours >= 8 && hours < 18);
      }
    };

    checkBusinessHours();
    const interval = setInterval(checkBusinessHours, 60000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Leistungen' },
    { id: 'about', label: 'Über uns' },
    { id: 'contact', label: 'Kontakt' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-neutral-950/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
  <img
    src="https://i.imgur.com/2YnQk6R.png"
    alt="CARFIX Logo"
    className="h-12 w-auto object-contain"
  />
</div>

          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-colors hover:text-orange-500 ${
                  activeSection === item.id ? 'text-orange-500' : 'text-neutral-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900/50 border border-neutral-800">
              <Clock className="w-4 h-4 text-orange-500" />
              <span className={`text-xs font-medium ${isOpen ? 'text-green-400' : 'text-red-400'}`}>
                {isOpen ? 'Geöffnet' : 'Geschlossen'}
              </span>
            </div>
            <a
              href="tel:017673893627"
              className="flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>Jetzt anrufen</span>
            </a>
          </nav>

          <button
            className="lg:hidden text-neutral-200 hover:text-orange-500 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-neutral-900 border-t border-neutral-800">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left py-2 text-base font-medium transition-colors hover:text-orange-500 ${
                  activeSection === item.id ? 'text-orange-500' : 'text-neutral-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-800/50 border border-neutral-700">
              <Clock className="w-4 h-4 text-orange-500" />
              <span className={`text-sm font-medium ${isOpen ? 'text-green-400' : 'text-red-400'}`}>
                {isOpen ? 'Geöffnet' : 'Geschlossen'}
              </span>
            </div>
            <a
              href="tel:017673893627"
              className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>Jetzt anrufen</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
