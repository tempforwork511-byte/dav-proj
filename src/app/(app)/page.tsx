'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ComparisonChart } from "@/components/dashboard/comparison-chart";
import { ForecastChart } from "@/components/dashboard/forecast-chart";
import { IndiaEnergyMixChart } from "@/components/dashboard/india-energy-mix-chart";
import { IndiaGenerationChart } from "@/components/dashboard/india-generation-chart";
import { IndiaStateChart } from "@/components/dashboard/india-map";
import { TimeSeriesChart } from "@/components/dashboard/time-series-chart";
import { DriverAnalytics } from "@/components/dashboard/driver-analytics";
import { timeSeriesData, comparisonData } from "@/lib/data";


interface DashboardPageProps {
  region?: string;
}

export default function DashboardPage({ region = 'world' }: DashboardPageProps) {
  const isIndia = region === 'india';
  const isWorld = region === 'world';
  const countryName = region.charAt(0).toUpperCase() + region.slice(1);
  
  const singleCountryTimeSeries = isWorld || isIndia ? timeSeriesData : timeSeriesData.map(d => ({
    year: d.year,
    [countryName]: d[countryName as keyof typeof d],
  }));

  return (
    <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          {isIndia ? 'India Energy Dashboard' : `${countryName} & Global Energy Overview`}
        </h1>
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {isIndia ? (
              <Card className="lg:col-span-2">
                  <CardHeader>
                      <CardTitle>India: Renewable Energy by State (GWh)</CardTitle>
                      <CardDescription>Renewable energy generation by state in India. Hover for details.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <IndiaStateChart />
                  </CardContent>
              </Card>
            ) : (
               <Card className="lg:col-span-2">
                  <CardHeader>
                      <CardTitle>Driver Analytics</CardTitle>
                      <CardDescription>AI-powered insights on adoption drivers.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <DriverAnalytics />
                  </CardContent>
              </Card>
            )}
            
            {isIndia ? (
              <Card>
                  <CardHeader>
                      <CardTitle>India: Energy Mix</CardTitle>
                      <CardDescription>Renewable vs. Non-Renewable sources.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <IndiaEnergyMixChart />
                  </CardContent>
              </Card>
            ) : (
              <Card>
                  <CardHeader>
                      <CardTitle>Cross-Country Comparison</CardTitle>
                      <CardDescription>Capacity (GW) by technology type.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <ComparisonChart data={comparisonData} selectedCountry={isWorld ? undefined : countryName} />
                  </CardContent>
              </Card>
            )}
        </div>

        {isIndia && (
            <div className="grid grid-cols-1 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>India: Electricity Generation (TWh)</CardTitle>
                        <CardDescription>Generation by source over the last decade.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <IndiaGenerationChart />
                    </CardContent>
                </Card>
            </div>
        )}
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>{isWorld ? 'Global' : countryName} Time Series Analysis</CardTitle>
                    <CardDescription>Installed capacity (GW) over the last decade.</CardDescription>
                </CardHeader>
                <CardContent>
                    <TimeSeriesChart data={singleCountryTimeSeries} showAll={isWorld} />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Forecast vs. Targets</CardTitle>
                    <CardDescription>Projected vs. targeted capacity growth for Germany.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ForecastChart />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
