import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ComparisonChart } from "@/components/dashboard/comparison-chart";
import { DriverAnalytics } from "@/components/dashboard/driver-analytics";
import { ForecastChart } from "@/components/dashboard/forecast-chart";
import { IndiaEnergyMixChart } from "@/components/dashboard/india-energy-mix-chart";
import { IndiaGenerationChart } from "@/components/dashboard/india-generation-chart";
import { IndiaStateChart } from "@/components/dashboard/india-map";
import { TimeSeriesChart } from "@/components/dashboard/time-series-chart";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Global & India Energy Dashboard</h1>
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>India: Renewable Energy by State (GWh)</CardTitle>
                    <CardDescription>Renewable energy generation by state in India. Hover for details.</CardDescription>
                </CardHeader>
                <CardContent>
                    <IndiaStateChart />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>India: Energy Mix</CardTitle>
                    <CardDescription>Renewable vs. Non-Renewable sources.</CardDescription>
                </CardHeader>
                <CardContent>
                    <IndiaEnergyMixChart />
                </CardContent>
            </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>India: Electricity Generation (TWh)</CardTitle>
                    <CardDescription>Generation by source over the last decade.</CardDescription>
                </CardHeader>
                <CardContent>
                    <IndiaGenerationChart />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Global Time Series Analysis</CardTitle>
                    <CardDescription>Installed capacity (GW) over the last decade.</CardDescription>
                </CardHeader>
                <CardContent>
                    <TimeSeriesChart />
                </CardContent>
            </Card>
        </div>
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>Cross-Country Comparison</CardTitle>
                    <CardDescription>Capacity (GW) by technology type.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ComparisonChart />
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
            <Card>
                <CardHeader>
                    <CardTitle>Driver Analytics</CardTitle>
                    <CardDescription>AI-powered insights on adoption drivers.</CardDescription>
                </CardHeader>
                <CardContent>
                    <DriverAnalytics />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
