# Dynamic Dashboard

A React-based dynamic dashboard application that allows users to customize their dashboard with various widgets organized into categories.


## Live Link
[https://assign-nine-xi.vercel.app/]
## Features

- **Dynamic Widget System**: Add and remove widgets dynamically from categories
- **Category Organization**: Widgets are organized into categories (CSPM, CWPP, Image, Ticket)
- **Search Functionality**: Search through all widgets by name or content
- **Custom Widget Creation**: Create custom widgets with custom names and content
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, modern interface inspired by cloud security dashboards

## Widget Types

1. **Donut Charts**: Display data with segments and legends
2. **Bar Charts**: Show horizontal bar charts with different risk levels
3. **Placeholder Widgets**: For widgets with no data
4. **Custom Widgets**: User-created widgets with custom content


## Screenshots
<img width="1898" height="945" alt="image" src="https://github.com/user-attachments/assets/8c98bbd3-b793-4e7a-bd2e-837cc0a232ce" />


<img width="1914" height="943" alt="image" src="https://github.com/user-attachments/assets/de0f7b82-a2a9-42b1-93dd-c5f1ba914a28" />

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Navigate to the project directory:
   ```bash
   cd assign
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

### Adding Widgets

1. Click the "Add Widget +" button in the header
2. Select a category tab (CSPM, CWPP, Image, Ticket)
3. Check the widgets you want to add
4. Optionally, create a custom widget by filling in the form
5. Click "Confirm" to add the widgets

### Removing Widgets

1. **Method 1**: Click the "✕" button on any widget to remove it
2. **Method 2**: Open the "Add Widget" modal, uncheck widgets, and confirm

### Searching Widgets

Use the search bar in the header to search for widgets by name or content.

### Creating Custom Widgets

1. Open the "Add Widget" modal
2. Scroll down to the "Add Custom Widget" section
3. Enter a widget name and content/description
4. Select a category for the widget
5. Click "Confirm"

## Project Structure

```
assign/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── Widget.js
│   │   └── AddWidgetModal.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── dashboard-data.json
├── package.json
└── README.md
```

## Data Structure

The dashboard data is stored in `dashboard-data.json` and contains:

- **Dashboard Title**: Main dashboard title
- **Categories**: Array of category objects with widgets
- **Available Widgets**: List of all available widgets for selection

### Category Structure
```json
{
  "id": "category-id",
  "name": "Category Name",
  "widgets": [...]
}
```

### Widget Structure
```json
{
  "id": "widget-id",
  "name": "Widget Name",
  "content": "Widget content or description",
  "type": "widget-type",
  "data": {...}
}
```

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (one-way operation)

## Technologies Used

- React 18
- CSS3 (with modern features like Grid and Flexbox)
- JavaScript ES6+
- Create React App

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
