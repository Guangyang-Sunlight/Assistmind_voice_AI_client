"use client";

import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface CallVolumeChartProps {
  timeRange: string;
  callVolumeView: string;
}

const CallVolumeChart = ({
  timeRange,
  callVolumeView,
}: CallVolumeChartProps) => {
  // Dynamic data based on view
  const getChartData = () => {
    if (callVolumeView === "monthly") {
      return {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        datasets: [
          {
            label: "Call Volume",
            data: [120, 180, 150, 200],
          },
        ],
      };
    } else {
      return {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Call Volume",
            data: [15, 25, 35, 30, 55, 40, 20],
          },
        ],
      };
    }
  };

  const chartData = getChartData();

  // Calculate dynamic Y-axis max based on data
  const maxDataValue = Math.max(...chartData.datasets[0].data);
  const yAxisMax = Math.ceil(maxDataValue * 1.2); // Add 20% padding

  const data = {
    labels: chartData.labels,
    datasets: [
      {
        label: "Call Volume",
        data: chartData.datasets[0].data,
        borderColor: "#4A48FF",
        // backgroundColor: '#4A48FF',
        backgroundColor: (context: any) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          if (!chartArea) {
            // This ensures gradients are rendered correctly on first draw
            return null;
          }

          // Create vertical gradient
          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );
          gradient.addColorStop(0, "#4A48FF"); // Start color
          gradient.addColorStop(1, "#4A48FF00"); // End transparent
          return gradient;
        },
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "white",
        pointBorderColor: "#4A48FF",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "#3B82F6",
        pointHoverBorderColor: "#ffffff",
        pointHoverBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      datalabels: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#374151",
        bodyColor: "#3B82F6",
        borderColor: "#E5E7EB",
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        titleFont: {
          size: 16,
          weight: "600",
          family: "Manrope, sans-serif",
        },
        bodyFont: {
          size: 16,
          weight: "700",
          family: "Manrope, sans-serif",
        },
        callbacks: {
          title: (context: any) => {
            return context[0].label;
          },
          label: (context: any) => {
            return `${context.parsed.y} calls`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: "#E5E7EB",
          borderColor: "#E5E7EB",
          borderDash: [3, 3],
        },
        ticks: {
          color: "#6B7280",
          font: {
            size: 16,
            family: "Manrope, sans-serif",
          },
        },
        border: {
          display: false,
        },
      },
      y: {
        min: 0,
        max: yAxisMax,
        ticks: {
          stepSize: Math.ceil(yAxisMax / 4), // Dynamic step size based on max value
          color: "#6B7280",
          font: {
            size: 16,
            family: "Manrope, sans-serif",
          },
          callback: function (value: any) {
            return value === 0 ? "00" : value.toString();
          },
        },
        grid: {
          color: "#E5E7EB",
          borderColor: "#E5E7EB",
          borderDash: [5, 5],
        },
        border: {
          display: false,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: "index" as const,
    },
  };

  return (
    <div className="h-64 sm:h-96 2xl:h-80 w-full">
      <Line data={data} options={options as any} />
    </div>
  );
};

export default CallVolumeChart;
