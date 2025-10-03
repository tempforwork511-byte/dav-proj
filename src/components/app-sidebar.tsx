import { Logo } from '@/components/logo';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Sun, Wind, Waves, Mountain } from 'lucide-react';
import { countries } from '@/lib/data';

interface AppSidebarContentProps {
  onRegionChange?: (region: string) => void;
  region?: string;
}

export function AppSidebarContent({ onRegionChange, region = 'india' }: AppSidebarContentProps) {
  return (
    <div className="flex-1 overflow-auto py-4">
      <div className="space-y-6 px-4">
        <div>
          <Label htmlFor="region-selector" className="text-sm font-semibold">Region</Label>
          <Select value={region} onValueChange={onRegionChange}>
            <SelectTrigger id="region-selector" className="mt-2">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="world">World</SelectItem>
              {countries.map(country => (
                <SelectItem key={country} value={country.toLowerCase()}>{country}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label className="text-sm font-semibold">Technology</Label>
          <div className="space-y-3 pt-2">
             <div className="flex items-center space-x-2">
                <Checkbox id="tech-solar" defaultChecked />
                <Label htmlFor="tech-solar" className="font-normal flex items-center gap-2"><Sun className="w-4 h-4 text-accent" />Solar</Label>
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="tech-wind" defaultChecked />
                <Label htmlFor="tech-wind" className="font-normal flex items-center gap-2"><Wind className="w-4 h-4 text-primary" />Wind</Label>
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="tech-hydro" defaultChecked />
                <Label htmlFor="tech-hydro" className="font-normal flex items-center gap-2"><Waves className="w-4 h-4 text-blue-500" />Hydro</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="tech-coal" defaultChecked />
                <Label htmlFor="tech-coal" className="font-normal flex items-center gap-2"><Mountain className="w-4 h-4 text-gray-500" />Coal</Label>
            </div>
          </div>
        </div>

        <div>
          <Label htmlFor="time-period" className="text-sm font-semibold">Time Period: 2015-2024</Label>
          <Slider defaultValue={[2015, 2024]} min={2015} max={2024} step={1} className="mt-4" />
        </div>

        <div>
          <Label className="text-sm font-semibold">Metric</Label>
          <Select defaultValue="generation">
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Installed Capacity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="capacity">Installed Capacity</SelectItem>
              <SelectItem value="generation">Generation</SelectItem>
              <SelectItem value="share">Share of Electricity</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Separator />
        
        <div>
          <Label className="text-sm font-semibold">Capacity View</Label>
          <RadioGroup defaultValue="raw" className="mt-2 space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="raw" id="raw" />
              <Label htmlFor="raw" className="font-normal">Raw Capacity</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="per-capita" id="per-capita" />
              <Label htmlFor="per-capita" className="font-normal">Per Capita</Label>
            </div>
          </RadioGroup>
        </div>
      </div>
    </div>
  )
}


type AppSidebarProps = {
    onRegionChange?: (region: string) => void;
    region?: string;
};

export function AppSidebar({ onRegionChange, region }: AppSidebarProps) {
  return (
    <aside className="hidden border-r bg-card lg:block">
      <div className="flex h-full max-h-screen flex-col">
        <div className="flex h-14 items-center border-b px-6 lg:h-[60px]">
          <Logo />
        </div>
        <AppSidebarContent onRegionChange={onRegionChange} region={region} />
      </div>
    </aside>
  );
}
