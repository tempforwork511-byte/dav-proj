import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ComparisonChart } from "@/components/dashboard/comparison-chart";
import { DriverAnalytics } from "@/components/dashboard/driver-analytics";
import { ForecastChart } from "@/components/dashboard/forecast-chart";
import { TimeSeriesChart } from "@/components/dashboard/time-series-chart";
import { WorldMap } from "@/components/dashboard/world-map";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Global Energy Dashboard</h1>
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Global Renewable Energy Map</CardTitle>
                    <CardDescription>Renewable energy metrics by country. Hover over a country for details.</CardDescription>
                </CardHeader>
                <CardContent>
                    <WorldMap />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Time Series Analysis</CardTitle>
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
