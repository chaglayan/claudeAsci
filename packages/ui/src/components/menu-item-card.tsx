import * as React from 'react';
import { Clock, Leaf, Wheat } from 'lucide-react';
import { cn } from '../lib/utils';
import { Card, CardContent } from './card';
import { Badge } from './badge';
import { Button } from './button';

interface MenuItemCardProps {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  currency: string;
  preparationTime?: number | null;
  servingSize?: string | null;
  imageUrl?: string | null;
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isAvailable: boolean;
  onAddToCart?: () => void;
  onViewDetails?: () => void;
  className?: string;
  formatPrice: (price: number, currency: string) => string;
  labels: {
    addToCart: string;
    outOfStock: string;
    minutes: string;
    vegetarian: string;
    vegan: string;
    glutenFree: string;
  };
}

export function MenuItemCard({
  name,
  description,
  price,
  currency,
  preparationTime,
  servingSize,
  imageUrl,
  isVegetarian,
  isVegan,
  isGlutenFree,
  isAvailable,
  onAddToCart,
  onViewDetails,
  className,
  formatPrice,
  labels,
}: MenuItemCardProps) {
  return (
    <Card
      className={cn(
        'overflow-hidden transition-all hover:shadow-md',
        !isAvailable && 'opacity-60',
        className
      )}
    >
      <CardContent className="p-0">
        <div className="flex">
          {imageUrl && (
            <div
              className="w-32 h-32 bg-cover bg-center shrink-0 cursor-pointer"
              style={{ backgroundImage: `url(${imageUrl})` }}
              onClick={onViewDetails}
            />
          )}
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 cursor-pointer" onClick={onViewDetails}>
                <h3 className="font-medium text-foreground">{name}</h3>
                {description && (
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {description}
                  </p>
                )}
              </div>
              <span className="font-semibold text-primary ml-2">
                {formatPrice(price, currency)}
              </span>
            </div>

            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {preparationTime && (
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="h-3 w-3 mr-1" />
                  {preparationTime} {labels.minutes}
                </div>
              )}
              {servingSize && (
                <span className="text-xs text-muted-foreground">
                  {servingSize}
                </span>
              )}
              {isVegetarian && (
                <Badge variant="success" className="text-xs py-0">
                  <Leaf className="h-3 w-3 mr-1" />
                  {labels.vegetarian}
                </Badge>
              )}
              {isVegan && (
                <Badge variant="success" className="text-xs py-0">
                  {labels.vegan}
                </Badge>
              )}
              {isGlutenFree && (
                <Badge variant="outline" className="text-xs py-0">
                  <Wheat className="h-3 w-3 mr-1" />
                  {labels.glutenFree}
                </Badge>
              )}
            </div>

            <div className="mt-3">
              <Button
                size="sm"
                onClick={onAddToCart}
                disabled={!isAvailable}
                className="w-full"
              >
                {isAvailable ? labels.addToCart : labels.outOfStock}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
