'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { analyzeAdoptionDrivers } from '@/ai/flows/analyze-adoption-drivers';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { countries, timeSeriesData } from '@/lib/data';

const formSchema = z.object({
  country: z.string().min(1, 'Please select a country.'),
  factors: z.string().min(1, 'Please enter factors.'),
  timePeriod: z.string().min(1, 'Please enter a time period.'),
});

export function DriverAnalytics() {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      country: 'Germany',
      factors: 'policy, cost, GDP, investment',
      timePeriod: '2015-2025',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeAdoptionDrivers({
        ...values,
        factors: values.factors.split(',').map(f => f.trim()),
        data: timeSeriesData,
      });
      setAnalysis(result.insights);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not generate insights. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Country</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a country" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="factors"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Factors</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., policy, cost, GDP" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="timePeriod"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Time Period</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 2015-2025" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Analyze Drivers
          </Button>
        </form>
      </Form>
      {analysis && (
        <Alert>
          <Wand2 className="h-4 w-4" />
          <AlertTitle>AI-Generated Insights</AlertTitle>
          <AlertDescription className="text-sm">
            {analysis}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
