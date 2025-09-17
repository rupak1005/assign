import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import AddWidgetModal from './components/AddWidgetModal';
import { Button } from './components/ui/button';
import { Search, Plus, RefreshCw, MoreVertical } from 'lucide-react';
import dashboardData from './dashboard-data.json';

function App() {
  const [dashboard, setDashboard] = useState(dashboardData);
  const [showAddWidgetModal, setShowAddWidgetModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter widgets based on search query
  const filteredDashboard = {
    ...dashboard,
    categories: dashboard.categories.map(category => ({
      ...category,
      widgets: category.widgets.filter(widget =>
        widget.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        widget.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
  };

  const addWidget = (widgetId, categoryId) => {
    const availableWidget = dashboard.availableWidgets.find(w => w.id === widgetId);
    if (!availableWidget) return;

    const newWidget = {
      id: widgetId,
      name: availableWidget.name,
      content: `Custom content for ${availableWidget.name}`,
      type: 'custom',
      data: null
    };

    setDashboard(prevDashboard => ({
      ...prevDashboard,
      categories: prevDashboard.categories.map(category =>
        category.id === categoryId
          ? { ...category, widgets: [...category.widgets, newWidget] }
          : category
      )
    }));
  };

  const removeWidget = (widgetId, categoryId) => {
    setDashboard(prevDashboard => ({
      ...prevDashboard,
      categories: prevDashboard.categories.map(category =>
        category.id === categoryId
          ? { ...category, widgets: category.widgets.filter(w => w.id !== widgetId) }
          : category
      )
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="text-sm text-gray-500 font-normal">
            Home > Dashboard V2
          </div>
          <div className="flex-1 max-w-md mx-6 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Q Search anything..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-sm placeholder-gray-400"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button 
              onClick={() => setShowAddWidgetModal(true)}
              className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 text-sm font-medium"
            >
              Add Widget +
            </Button>
            <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
              <RefreshCw className="h-4 w-4 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
              <MoreVertical className="h-4 w-4 text-gray-600" />
            </button>
            <select className="px-3 py-2 border border-gray-200 rounded-md bg-white text-sm cursor-pointer hover:border-gray-300">
              <option>Last 2 days</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto">
        <h1 className="text-xl font-semibold text-gray-900 mb-6">
          {filteredDashboard.dashboardTitle}
        </h1>
        
        <Dashboard 
          dashboard={filteredDashboard}
          onRemoveWidget={removeWidget}
          onAddWidgetClick={() => setShowAddWidgetModal(true)}
        />
      </main>

      {showAddWidgetModal && (
        <AddWidgetModal
          availableWidgets={dashboard.availableWidgets}
          categories={dashboard.categories}
          onAddWidget={addWidget}
          onRemoveWidget={removeWidget}
          onClose={() => setShowAddWidgetModal(false)}
        />
      )}
    </div>
  );
}

export default App;
