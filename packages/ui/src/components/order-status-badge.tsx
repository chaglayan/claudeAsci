import * as React from 'react';
import {
  Clock,
  CheckCircle,
  XCircle,
  ChefHat,
  Package,
  Truck,
  Check,
  Ban,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Badge } from './badge';

type OrderStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'PREPARING'
  | 'READY_FOR_PICKUP'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

interface OrderStatusBadgeProps {
  status: OrderStatus;
  label: string;
  className?: string;
}

const statusConfig: Record<
  OrderStatus,
  { icon: React.ElementType; variant: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning' | 'info' }
> = {
  PENDING: { icon: Clock, variant: 'warning' },
  APPROVED: { icon: CheckCircle, variant: 'info' },
  REJECTED: { icon: XCircle, variant: 'destructive' },
  PREPARING: { icon: ChefHat, variant: 'warning' },
  READY_FOR_PICKUP: { icon: Package, variant: 'info' },
  OUT_FOR_DELIVERY: { icon: Truck, variant: 'info' },
  DELIVERED: { icon: Check, variant: 'success' },
  CANCELLED: { icon: Ban, variant: 'destructive' },
};

export function OrderStatusBadge({
  status,
  label,
  className,
}: OrderStatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={cn('gap-1', className)}>
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  );
}
