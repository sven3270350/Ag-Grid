# AG-Grid Excel-like Selection POC

## Overview
This POC demonstrates Excel-like cell selection functionality in AG-Grid with Angular, featuring individual cell selection and full column selection with visual feedback.

## Key Features

### ✅ **Excel-like Selection Behavior**
- **Individual Cell Selection**: Click any cell to select only that cell
- **Column Selection**: Click column header to select all cells in that column
- **Exclusive Selection**: Only one cell or one column can be selected at a time
- **Toggle Selection**: Click again on selected cell/column to deselect

### ✅ **Visual Feedback**
- **Green Background**: Selected cells display with `#90EE90` background color
- **Real-time Updates**: Selection changes are immediately visible
- **Clear Visual Distinction**: Unselected cells remain with default styling

## Technical Implementation

### **Key Components**

#### **Selection State Management**
```typescript
private selectedCells: Map<number, string> = new Map(); // rowIndex -> colId
```
- Uses Map for O(1) lookup performance
- Stores row index and column ID pairs
- Efficient memory usage for large datasets

#### **Cell Selection Logic**
- **Individual Selection**: Clears all selections, then selects clicked cell
- **Column Selection**: Clears all selections, then selects entire column
- **Toggle Behavior**: Deselects if same cell/column clicked again

#### **Dynamic Cell Styling**
```typescript
cellClass: (params) => this.getCellClass(params)
```
- Dynamic class assignment based on selection state
- Real-time style updates via `refreshCells({ force: true })`

### **AG-Grid Modules Required**
```typescript
ModuleRegistry.registerModules([
  ClientSideRowModelModule,    // Core row model
  ValidationModule,            // Grid validation
  TextFilterModule,           // Text filtering
  NumberFilterModule,         // Number filtering
  DateFilterModule,           // Date filtering
  CellStyleModule,            // Cell styling
  RenderApiModule,            // Refresh API
  RowApiModule               // Row operations
]);
```
### **Column Configuration**
| Column | Type | Width | Filter |
|--------|------|-------|--------|
| ID | Number | 80px | Number |
| First Name | Text | 120px | Text |
| Last Name | Text | 120px | Text |
| Email | Text | 200px | Text |
| Department | Text | 130px | Text |
| Position | Text | 150px | Text |
| Salary | Currency | 100px | Number |
| Start Date | Date | 120px | Date |
| Age | Number | 80px | Number |
| City | Text | 120px | Text |
| Country | Text | 120px | Text |
| Phone | Text | 140px | Text |

## Configuration Details

### **Grid Settings**
```typescript
[suppressCellFocus]="true"           // Disable cell focus
[suppressClickEdit]="true"           // Disable editing
[suppressRowClickSelection]="true"   // Disable row selection
[theme]="'legacy'"                   // Use legacy theme
sortable: false                      // Disable sorting
```

### **Event Handling**
- **Cell Clicks**: `(cellClicked)="onCellClicked($event)"`
- **Header Clicks**: `(columnHeaderClicked)="onHeaderClicked($event)"`
- **Grid Ready**: `(gridReady)="onGridReady($event)"`

## Performance Characteristics

### **Scalability**
- ✅ **1000+ Rows**: Tested with 1000 rows without performance issues
- ✅ **Real-time Updates**: Instant visual feedback on selection changes
- ✅ **Memory Efficient**: Map-based selection storage
- ✅ **Virtual Scrolling**: AG-Grid handles large datasets efficiently

### **User Experience**
- ✅ **Responsive**: Immediate visual feedback
- ✅ **Intuitive**: Excel-like behavior familiar to users
- ✅ **Consistent**: Predictable selection patterns
- ✅ **Accessible**: Clear visual indicators

## Usage Examples

### **Individual Cell Selection**
1. Click any cell in the grid
2. Cell background turns green
3. All other selections are cleared
4. Click same cell again to deselect

### **Column Selection**
1. Click any column header
2. All cells in that column turn green
3. All other selections are cleared
4. Click same header again to deselect

### **Selection Switching**
1. Select a cell or column
2. Click different cell/column
3. Selection moves to new target
4. Previous selection is automatically cleared

## Code Structure

```
src/
├── app/
│   └── app.component.ts     # Main component with grid logic
├── styles.scss              # Global styles and AG-Grid themes
├── index.html              # Application entry point
└── main.ts                 # Angular bootstrap
```
