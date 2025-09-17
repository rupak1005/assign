import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Button } from './ui/button';
import { X, BarChart3 } from 'lucide-react';
import DonutChart from './DonutChart';
import BarChart from './BarChart';

const Widget = ({ widget, categoryId, onRemove }) => {
  const handleRemove = () => {
    onRemove(widget.id, categoryId);
  };

  const renderWidgetContent = () => {
    switch (widget.type) {
      case 'donut-chart':
        return (
          <DonutChart 
            data={widget.data} 
            title={widget.name}
            total={widget.data.total}
          />
        );
      
      case 'bar-chart':
        return (
          <BarChart 
            data={widget.data} 
            title={widget.content}
            total={widget.data.total}
          />
        );
      
      case 'placeholder':
        return (
          <div className="flex flex-col items-center justify-center space-y-3 text-gray-400">
            <BarChart3 className="h-8 w-8 opacity-30" />
            <div className="text-sm font-medium text-gray-500">{widget.content}</div>
          </div>
        );
      
      default:
        return (
          <div className="text-center text-gray-700 text-xs">
            <p>{widget.content}</p>
          </div>
        );
    }
  };

  return (
    <Card className="min-w-[280px] flex-shrink-0 shadow-sm hover:shadow-md transition-shadow bg-white border border-gray-200 rounded-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 px-4 pt-4">
        <CardTitle className="text-sm font-semibold text-gray-900">{widget.name}</CardTitle>
        <Button 
          variant="ghost" 
          size="icon"
          onClick={handleRemove}
          className="h-6 w-6 text-gray-400 hover:text-red-500"
        >
          <X className="h-3 w-3" />
        </Button>
      </CardHeader>
      <CardContent className="pt-0 px-4 pb-4">
        <div className="flex items-center justify-center min-h-[160px]">
          {renderWidgetContent()}
        </div>
      </CardContent>
    </Card>
  );
};

export default Widget;
