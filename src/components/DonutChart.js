import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const DonutChart = ({ data, title, total }) => {
  const chartData = {
    labels: data.segments.map(segment => segment.label),
    datasets: [
      {
        data: data.segments.map(segment => segment.value),
        backgroundColor: data.segments.map(segment => segment.color),
        borderColor: data.segments.map(segment => segment.color),
        borderWidth: 2,
        cutout: '70%', // This creates the donut hole
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // We're using custom legend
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
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      },
    },
    elements: {
      arc: {
        borderWidth: 0,
      },
    },
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-2">
      <div className="relative w-24 h-24 mb-3">
        <Doughnut data={chartData} options={options} />
        {/* Center text overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-sm font-semibold text-gray-900 leading-tight">{total}</div>
            <div className="text-xs text-gray-600 leading-tight">Total</div>
          </div>
        </div>
      </div>
      <div className="w-full px-1">
        {data.segments.map((segment, index) => (
          <div key={index} className="flex items-center space-x-2 text-xs mb-1">
            <div 
              className="w-2 h-2 rounded-full flex-shrink-0" 
              style={{ backgroundColor: segment.color }}
            ></div>
            <span className="text-gray-700">{segment.label} ({segment.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart;
