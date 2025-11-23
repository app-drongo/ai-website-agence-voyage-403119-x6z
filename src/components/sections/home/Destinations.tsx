'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, ArrowRight, Calendar, Users } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_DESTINATIONS = {
  title: 'Nos Destinations Coup de Cœur',
  subtitle: 'Des expériences authentiques dans les plus beaux endroits du monde',
  destinations: [
    {
      id: 'santorini',
      name: 'Santorini, Grèce',
      description: 'Couchers de soleil magiques et architecture cycladique',
      imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop',
      imageAlt: 'Vue panoramique de Santorini avec ses maisons blanches et bleues',
      price: 'À partir de 1 299€',
      duration: '7 jours',
      groupSize: '2-8 personnes',
      rating: 4.9,
      category: 'Romantique',
      ctaText: 'Découvrir',
      ctaHref: '/destinations/santorini',
    },
    {
      id: 'kyoto',
      name: 'Kyoto, Japon',
      description: 'Temples ancestraux et jardins zen traditionnels',
      imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop',
      imageAlt: 'Temple traditionnel de Kyoto entouré de cerisiers en fleurs',
      price: 'À partir de 1 899€',
      duration: '10 jours',
      groupSize: '4-12 personnes',
      rating: 4.8,
      category: 'Culturel',
      ctaText: 'Explorer',
      ctaHref: '/destinations/kyoto',
    },
    {
      id: 'maldives',
      name: 'Maldives',
      description: 'Eaux cristallines et villas sur pilotis',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      imageAlt: 'Villa sur pilotis aux Maldives avec eau turquoise',
      price: 'À partir de 2 499€',
      duration: '5 jours',
      groupSize: '2-4 personnes',
      rating: 5.0,
      category: 'Luxe',
      ctaText: 'Réserver',
      ctaHref: '/destinations/maldives',
    },
  ],
  viewAllText: 'Voir toutes nos destinations',
  viewAllHref: '/destinations',
} as const;

type DestinationsProps = Partial<typeof DEFAULT_DESTINATIONS>;

export default function Destinations(props: DestinationsProps) {
  const config = { ...DEFAULT_DESTINATIONS, ...props };
  const navigate = useSmartNavigation();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleDestinationClick = (href: string) => {
    navigate(href);
  };

  const handleViewAllClick = () => {
    navigate(config.viewAllHref);
  };

  return (
    <section id="destinations" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {config.destinations.map((destination, idx) => (
            <Card
              key={destination.id}
              className="group cursor-pointer overflow-hidden border-border hover:shadow-xl transition-all duration-300 bg-card text-card-foreground"
              onMouseEnter={() => setHoveredCard(destination.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleDestinationClick(destination.ctaHref)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={destination.imageUrl}
                  alt={destination.imageAlt}
                  width={800}
                  height={600}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  data-editable-src={`destinations[${idx}].imageUrl`}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    <span data-editable={`destinations[${idx}].category`}>
                      {destination.category}
                    </span>
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 bg-background/90 text-foreground px-2 py-1 rounded-lg flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span
                    className="text-sm font-medium"
                    data-editable={`destinations[${idx}].rating`}
                  >
                    {destination.rating}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    <span data-editable={`destinations[${idx}].name`}>{destination.name}</span>
                  </h3>
                  <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
                </div>

                <p className="text-muted-foreground mb-4 line-clamp-2">
                  <span data-editable={`destinations[${idx}].description`}>
                    {destination.description}
                  </span>
                </p>

                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span data-editable={`destinations[${idx}].duration`}>
                      {destination.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span data-editable={`destinations[${idx}].groupSize`}>
                      {destination.groupSize}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary">
                    <span data-editable={`destinations[${idx}].price`}>{destination.price}</span>
                  </div>
                  <Button
                    className="bg-primary text-primary-foreground hover:bg-primary/90 group-hover:translate-x-1 transition-transform"
                    onClick={e => {
                      e.stopPropagation();
                      handleDestinationClick(destination.ctaHref);
                    }}
                    data-editable-href={`destinations[${idx}].ctaHref`}
                    data-href={destination.ctaHref}
                  >
                    <span data-editable={`destinations[${idx}].ctaText`}>
                      {destination.ctaText}
                    </span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-border hover:bg-accent hover:text-accent-foreground"
            onClick={handleViewAllClick}
            data-editable-href="viewAllHref"
            data-href={config.viewAllHref}
          >
            <span data-editable="viewAllText">{config.viewAllText}</span>
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
