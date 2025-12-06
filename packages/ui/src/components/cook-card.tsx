import * as React from 'react';
import { MapPin } from 'lucide-react';
import { cn } from '../lib/utils';
import { Card, CardContent } from './card';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import { Badge } from './badge';
import { RatingStars } from './rating-stars';

interface CookCardProps {
  id: string;
  firstName: string;
  lastName: string;
  profilePictureUrl?: string | null;
  specialty?: string | null;
  avgRating: number;
  totalRatings: number;
  isAvailable: boolean;
  canDeliver: boolean;
  distance?: number;
  onClick?: () => void;
  className?: string;
  labels: {
    available: string;
    unavailable: string;
    delivery: string;
    km: string;
  };
}

export function CookCard({
  firstName,
  lastName,
  profilePictureUrl,
  specialty,
  avgRating,
  totalRatings,
  isAvailable,
  canDeliver,
  distance,
  onClick,
  className,
  labels,
}: CookCardProps) {
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  return (
    <Card
      className={cn(
        'overflow-hidden transition-all hover:shadow-lg cursor-pointer',
        !isAvailable && 'opacity-60',
        className
      )}
      onClick={onClick}
    >
      <CardContent className="p-0">
        <div className="relative h-40 bg-gradient-to-br from-primary/20 to-primary/5">
          <Avatar className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 h-24 w-24 border-4 border-background shadow-lg">
            <AvatarImage src={profilePictureUrl || undefined} alt={firstName} />
            <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          {!isAvailable && (
            <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
              <Badge variant="secondary">{labels.unavailable}</Badge>
            </div>
          )}
        </div>

        <div className="pt-14 pb-4 px-4 text-center">
          <h3 className="font-semibold text-lg text-foreground">{firstName}</h3>

          {specialty && (
            <p className="text-sm text-muted-foreground mt-1">{specialty}</p>
          )}

          <div className="flex items-center justify-center mt-2">
            <RatingStars
              rating={avgRating}
              size="sm"
              showValue
              totalRatings={totalRatings}
            />
          </div>

          <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
            {canDeliver && (
              <Badge variant="info" className="text-xs">
                {labels.delivery}
              </Badge>
            )}
            {distance !== undefined && (
              <div className="flex items-center text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 mr-1" />
                {distance.toFixed(1)} {labels.km}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
