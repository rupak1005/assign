import React from 'react';
import Widget from './Widget';
import { Card } from './ui/card';
import { Plus } from 'lucide-react';

const Dashboard = ({ dashboard, onRemoveWidget, onAddWidgetClick }) => {
  return (
    <div className="space-y-6">
      {dashboard.categories.map(category => (
        <div key={category.id} className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900">{category.name}</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {category.widgets.map(widget => (
              <Widget
                key={widget.id}
                widget={widget}
                categoryId={category.id}
                onRemove={onRemoveWidget}
              />
            ))}
            <Card 
              className="min-w-[280px] flex-shrink-0 border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-gray-400 cursor-pointer transition-colors rounded-lg"
              onClick={onAddWidgetClick}
            >
              <div className="flex items-center justify-center h-[180px] text-gray-500">
                <div className="text-center">
                  <Plus className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">+ Add Widget</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
