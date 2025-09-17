import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';
import { Info } from 'lucide-react';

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
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="w-[40%] h-full right-0 top-0 translate-x-0 translate-y-0 rounded-l-lg rounded-r-none">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-gray-900">
            Add Widget
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-600">
            Personalise your dashboard by adding the following widget
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 bg-gray-100 rounded-md p-1">
              {tabs.map(tab => (
                <TabsTrigger 
                  key={tab} 
                  value={tab}
                  className="text-sm font-medium rounded-md data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
                >
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
            
            <TabsContent value={activeTab} className="mt-6">
              <div className="space-y-3">
                {filteredWidgets.map(widget => (
                  <div key={widget.id} className="flex items-center space-x-3 py-3 border-b border-gray-100 last:border-b-0">
                    <Checkbox
                      id={widget.id}
                      checked={selectedWidgets.has(widget.id)}
                      onCheckedChange={() => handleWidgetToggle(widget.id)}
                    />
                    <label 
                      htmlFor={widget.id}
                      className="flex items-center space-x-2 text-sm font-medium text-gray-900 cursor-pointer"
                    >
                      <Info className="h-4 w-4 text-blue-600" />
                      <span>{widget.name}</span>
                    </label>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Add Custom Widget</h3>
            <div className="space-y-4">
              <Input
                type="text"
                placeholder="Widget Name"
                value={customWidgetName}
                onChange={(e) => setCustomWidgetName(e.target.value)}
                className="w-full"
              />
              <textarea
                placeholder="Widget Content/Description"
                value={customWidgetText}
                onChange={(e) => setCustomWidgetText(e.target.value)}
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                rows="3"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleConfirm}
            disabled={selectedWidgets.size === 0 && (!customWidgetName || !customWidgetText || !selectedCategory)}
            className="bg-gray-900 hover:bg-gray-800"
          >
            Confirm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddWidgetModal;
