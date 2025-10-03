import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, textClassName }: { className?: string, textClassName?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="bg-primary p-1.5 rounded-lg">
        <Leaf className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className={cn("text-lg font-bold font-headline tracking-tight", textClassName)}>Renewable Insights</span>
    </div>
  );
}
