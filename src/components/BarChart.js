import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BarChart = ({ data, title, total }) => {
  const chartData = {
    labels: data.segments.map(segment => segment.label),
    datasets: [
      {
        label: 'Count',
        data: data.segments.map(segment => segment.value),
        backgroundColor: data.segments.map(segment => segment.color),
        borderColor: data.segments.map(segment => segment.color),
        borderWidth: 0,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    indexAxis: 'y', // Horizontal bars
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hide legend for bar charts
      },
      tooltip: {
        enabled: true,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        cornerRadius: 6,
        displayColors: true,
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed.x || 0;
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        display: false, // Hide x-axis
        grid: {
          display: false,
        },
      },
      y: {
        display: true,
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
            family: 'Inter, system-ui, sans-serif',
            weight: 'normal',
          },
          color: '#374151',
          padding: 8,
        },
      },
    },
    elements: {
      bar: {
        borderRadius: 2,
        borderSkipped: false,
      },
    },
  };

  return (
    <div className="w-full h-full flex flex-col">
      {title && (
        <div className="text-xs text-gray-600 mb-3 font-medium text-center">{title}</div>
      )}
      <div className="flex-1 min-h-[120px]">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default BarChart;
