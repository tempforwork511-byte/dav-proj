import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ForecastsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline tracking-tight">Forecasts</h1>
       <Card className="mt-6">
        <CardHeader>
          <CardTitle>Feature Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p>The detailed forecasts and targets view is currently under development. Please check back later!</p>
        </CardContent>
      </Card>
    </div>
  );
}
