import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
    borderWidth: number;
    pointBackgroundColor: string;
    pointBorderColor: string;
    pointBorderWidth: number;
    pointRadius: number;
    tension: number;
  }[];
}

interface InsightsChartsProps {
  timeMetricsData: ChartData;
  callResultsData: ChartData;
  chartOptions: any;
}

export default function InsightsCharts({
  timeMetricsData,
  callResultsData,
  chartOptions,
}: InsightsChartsProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Time Metrics Chart */}
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <CardTitle className="text-lg sm:text-2xl font-bold font-manrope">
            Time Metrics
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="relative h-80 w-full sm:h-96">
              <Line data={timeMetricsData} options={chartOptions} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call Results Chart */}
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <CardTitle className="text-lg sm:text-2xl font-bold font-manrope">
            Call Results
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="relative h-80 w-full sm:h-96">
              <Bar data={callResultsData} options={chartOptions} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
