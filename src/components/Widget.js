import React from 'react';

const Widget = ({ widget, categoryId, onRemove }) => {
  const handleRemove = () => {
    onRemove(widget.id, categoryId);
  };

  const renderWidgetContent = () => {
    switch (widget.type) {
      case 'donut-chart':
        return (
          <div className="donut-chart">
            <div className="donut-center">
              <span className="donut-total">{widget.data.total} Total</span>
            </div>
            <div className="donut-legend">
              {widget.data.segments.map((segment, index) => (
                <div key={index} className="legend-item">
                  <div 
                    className="legend-color" 
                    style={{ backgroundColor: segment.color }}
                  ></div>
                  <span>{segment.label} ({segment.value})</span>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'bar-chart':
        return (
          <div className="bar-chart">
            <div className="chart-summary">{widget.content}</div>
            <div className="bar-segments">
              {widget.data.segments.map((segment, index) => (
                <div key={index} className="bar-segment">
                  <div className="bar-label">
                    {segment.label} ({segment.value})
                  </div>
                  <div 
                    className="bar-fill" 
                    style={{ 
                      backgroundColor: segment.color,
                      width: `${(segment.value / widget.data.total) * 100}%`
                    }}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'placeholder':
        return (
          <div className="placeholder-content">
            <div className="placeholder-icon">📊</div>
            <div className="placeholder-text">{widget.content}</div>
          </div>
        );
      
      default:
        return (
          <div className="custom-content">
            <p>{widget.content}</p>
          </div>
        );
    }
  };

  return (
    <div className="widget">
      <div className="widget-header">
        <h3 className="widget-title">{widget.name}</h3>
        <button 
          className="remove-widget-btn"
          onClick={handleRemove}
          title="Remove widget"
        >
          ✕
        </button>
      </div>
      <div className="widget-content">
        {renderWidgetContent()}
      </div>
    </div>
  );
};

export default Widget;
