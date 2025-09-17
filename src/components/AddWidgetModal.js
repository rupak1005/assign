import React, { useState } from 'react';

const AddWidgetModal = ({ availableWidgets, categories, onAddWidget, onRemoveWidget, onClose }) => {
  const [activeTab, setActiveTab] = useState('CSPM');
  const [selectedWidgets, setSelectedWidgets] = useState(new Set());
  const [customWidgetName, setCustomWidgetName] = useState('');
  const [customWidgetText, setCustomWidgetText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const tabs = ['CSPM', 'CWPP', 'Image', 'Ticket'];
  
  const filteredWidgets = availableWidgets.filter(widget => 
    widget.category === activeTab
  );

  const handleWidgetToggle = (widgetId) => {
    const newSelected = new Set(selectedWidgets);
    if (newSelected.has(widgetId)) {
      newSelected.delete(widgetId);
    } else {
      newSelected.add(widgetId);
    }
    setSelectedWidgets(newSelected);
  };

  const handleConfirm = () => {
    // Add selected widgets to their respective categories
    selectedWidgets.forEach(widgetId => {
      const widget = availableWidgets.find(w => w.id === widgetId);
      if (widget) {
        // Find the category that matches the widget's category
        const targetCategory = categories.find(cat => 
          cat.name.toLowerCase().includes(widget.category.toLowerCase())
        );
        
        if (targetCategory) {
          onAddWidget(widgetId, targetCategory.id);
        }
      }
    });

    // Add custom widget if provided
    if (customWidgetName && customWidgetText && selectedCategory) {
      const customWidgetId = `custom-${Date.now()}`;
      const newCustomWidget = {
        id: customWidgetId,
        name: customWidgetName,
        content: customWidgetText,
        type: 'custom',
        data: null
      };

      // Add to available widgets
      availableWidgets.push({
        id: customWidgetId,
        name: customWidgetName,
        category: activeTab,
        description: customWidgetText
      });

      // Add to selected category
      const targetCategory = categories.find(cat => cat.id === selectedCategory);
      if (targetCategory) {
        onAddWidget(customWidgetId, targetCategory.id);
      }
    }

    onClose();
  };

  const handleCancel = () => {
    setSelectedWidgets(new Set());
    setCustomWidgetName('');
    setCustomWidgetText('');
    setSelectedCategory('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Add Widget</h2>
          <p className="modal-subtitle">
            Personalise your dashboard by adding the following widget
          </p>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        
        <div className="modal-body">
          
          <div className="modal-tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="widgets-list">
            {filteredWidgets.map(widget => (
              <div key={widget.id} className="widget-item">
                <label className="widget-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedWidgets.has(widget.id)}
                    onChange={() => handleWidgetToggle(widget.id)}
                  />
                  <span className="widget-name">
                    <span className="widget-icon">ℹ</span>
                    {widget.name}
                  </span>
                </label>
              </div>
            ))}
          </div>

          <div className="custom-widget-section">
            <h3>Add Custom Widget</h3>
            <div className="custom-widget-form">
              <input
                type="text"
                placeholder="Widget Name"
                value={customWidgetName}
                onChange={(e) => setCustomWidgetName(e.target.value)}
                className="custom-input"
              />
              <textarea
                placeholder="Widget Content/Description"
                value={customWidgetText}
                onChange={(e) => setCustomWidgetText(e.target.value)}
                className="custom-textarea"
                rows="3"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-select"
              >
                <option value="">Select Category</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
          <button 
            className="confirm-btn" 
            onClick={handleConfirm}
            disabled={selectedWidgets.size === 0 && (!customWidgetName || !customWidgetText || !selectedCategory)}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;
