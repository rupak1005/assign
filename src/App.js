import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import AddWidgetModal from './components/AddWidgetModal';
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
    <div className="app">
      <header className="dashboard-header">
        <div className="breadcrumb">
          Home > Dashboard V2
        </div>
        <div className="search-container">
          <input
            type="text"
            placeholder="Q Search anything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="header-actions">
          <button className="add-widget-btn" onClick={() => setShowAddWidgetModal(true)}>
            + Add Widget
          </button>
          <button className="refresh-btn">🔄</button>
          <button className="menu-btn">⋮</button>
          <select className="time-filter">
            <option>Last 2 days</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </div>
      </header>

      <main className="dashboard-main">
        <h1 className="dashboard-title">{filteredDashboard.dashboardTitle}</h1>
        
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
