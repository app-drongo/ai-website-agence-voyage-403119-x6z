'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, MapPin, Compass } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'Voyages Élégants',
  brandTagline: 'Découvrez le monde avec nos experts du voyage sur mesure',
  menuItems: [
    { label: 'Accueil', href: '#hero', icon: 'home' },
    { label: 'Destinations', href: '#destinations', icon: 'map' },
  ],
  ctaText: 'Réserver maintenant',
  ctaHref: '/contact',
  isSticky: true,
  showTagline: true,
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for sticky navigation
  useState(() => {
    if (typeof window !== 'undefined' && config.isSticky) {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  });

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'home':
        return <Compass className="w-4 h-4" />;
      case 'map':
        return <MapPin className="w-4 h-4" />;
      default:
        return <Compass className="w-4 h-4" />;
    }
  };

  return (
    <section
      id="navigation"
      className={`
        ${config.isSticky ? 'fixed top-0 left-0 right-0 z-50' : 'relative'}
        transition-all duration-300 ease-in-out
        ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-background'
        }
      `}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand Section */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Compass className="w-6 h-6" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-bold text-foreground">
                  <span data-editable="brandName">{config.brandName}</span>
                </h1>
                {config.showTagline && (
                  <p className="text-sm text-muted-foreground hidden lg:block">
                    <span data-editable="brandTagline">{config.brandTagline}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {config.menuItems.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    data-editable-href={`menuItems[${idx}].href`}
                    data-href={item.href}
                    className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors duration-200 font-medium"
                  >
                    {getIcon(item.icon)}
                    <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <Button
              onClick={() => handleNavClick(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  <Menu className="w-6 h-6" />
                  <span className="sr-only">Ouvrir le menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="bg-card text-card-foreground w-80 sm:w-96">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between pb-6 border-b border-border">
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold">
                          <span data-editable="brandName">{config.brandName}</span>
                        </h2>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex-1 py-6">
                    <ul className="space-y-4">
                      {config.menuItems.map((item, idx) => (
                        <li key={idx}>
                          <button
                            onClick={() => handleNavClick(item.href)}
                            data-editable-href={`menuItems[${idx}].href`}
                            data-href={item.href}
                            className="flex items-center space-x-3 w-full p-3 rounded-lg text-left hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                          >
                            {getIcon(item.icon)}
                            <span
                              data-editable={`menuItems[${idx}].label`}
                              className="text-lg font-medium"
                            >
                              {item.label}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mobile CTA */}
                  <div className="pt-6 border-t border-border">
                    <Button
                      onClick={() => handleNavClick(config.ctaHref)}
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-lg font-medium"
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                    </Button>

                    {config.showTagline && (
                      <p className="text-sm text-muted-foreground text-center mt-4 px-2">
                        <span data-editable="brandTagline">{config.brandTagline}</span>
                      </p>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </section>
  );
}
