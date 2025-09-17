import React from 'react';
import Widget from './Widget';

const Dashboard = ({ dashboard, onRemoveWidget, onAddWidgetClick }) => {
  return (
    <div className="dashboard">
      {dashboard.categories.map(category => (
        <div key={category.id} className="category">
          <h2 className="category-title">{category.name}</h2>
          <div className="widgets-grid">
            {category.widgets.map(widget => (
              <Widget
                key={widget.id}
                widget={widget}
                categoryId={category.id}
                onRemove={onRemoveWidget}
              />
            ))}
            <div 
              className="add-widget-placeholder"
              onClick={onAddWidgetClick}
            >
              <span>+ Add Widget</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
