import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridApi, GridReadyEvent, CellClickedEvent, ColumnHeaderClickedEvent, ModuleRegistry } from 'ag-grid-community';
import { 
  ClientSideRowModelModule, 
  ValidationModule, 
  TextFilterModule, 
  NumberFilterModule, 
  DateFilterModule, 
  CellStyleModule,
  RenderApiModule,
  RowApiModule
} from 'ag-grid-community';
import 'ag-grid-enterprise';

// Register the required modules
ModuleRegistry.registerModules([
  ClientSideRowModelModule, 
  ValidationModule, 
  TextFilterModule, 
  NumberFilterModule, 
  DateFilterModule, 
  CellStyleModule,
  RenderApiModule,
  RowApiModule
]);

interface RowData {
  [key: string]: any;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AgGridAngular],
  template: `
    <div class="container">
      <h1>AG Grid Angular Example</h1>
      <div class="grid-container ag-theme-alpine" style="height: 600px; width: 100%;">
        <ag-grid-angular
          [rowData]="rowData"
          [columnDefs]="columnDefs"
          [defaultColDef]="defaultColDef"
          [suppressCellFocus]="true"
          [theme]="'legacy'"
          [suppressClickEdit]="true"
          [suppressRowClickSelection]="true"
          style="height: 600px;"
          (gridReady)="onGridReady($event)"
          (cellClicked)="onCellClicked($event)"
          (columnHeaderClicked)="onHeaderClicked($event)"
        ></ag-grid-angular>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    h1 {
      color: #333;
      text-align: center;
      margin-bottom: 30px;
    }
    
    .grid-container {
      border: 1px solid #ddd;
      border-radius: 4px;
      overflow: hidden;
    }
    
    .info-panel {
      margin-top: 20px;
      padding: 15px;
      background-color: #f5f5f5;
      border-radius: 4px;
      border-left: 4px solid #007bff;
    }
    
    .info-panel p {
      margin: 5px 0;
      color: #666;
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'AG Grid Angular Example';
  
  private gridApi!: GridApi;
  private selectedCells: Map<number, string> = new Map(); // rowIndex -> colId
  
  columnDefs: ColDef[] = [];
  rowData: RowData[] = [];
  
  defaultColDef: ColDef = {
    sortable: false,
    filter: true,
    resizable: true,
    width: 120,
    cellClass: (params) => {
      return this.getCellClass(params);
    }
  };

  ngOnInit() {
    this.generateMockData();
  }

  generateMockData() {
    // Generate realistic column definitions with varied data types
    this.columnDefs = [
      {
        field: 'id',
        headerName: 'ID',
        width: 80,
        sortable: false,
        filter: 'agNumberColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'firstName',
        headerName: 'First Name',
        width: 120,
        sortable: false,
        filter: 'agTextColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'lastName',
        headerName: 'Last Name',
        width: 120,
        sortable: false,
        filter: 'agTextColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'email',
        headerName: 'Email',
        width: 200,
        sortable: false,
        filter: 'agTextColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'department',
        headerName: 'Department',
        width: 130,
        sortable: false,
        filter: 'agTextColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'position',
        headerName: 'Position',
        width: 150,
        sortable: false,
        filter: 'agTextColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'salary',
        headerName: 'Salary',
        width: 100,
        sortable: false,
        filter: 'agNumberColumnFilter',
        valueFormatter: (params) => '$' + params.value?.toLocaleString(),
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'startDate',
        headerName: 'Start Date',
        width: 120,
        sortable: false,
        filter: 'agDateColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'age',
        headerName: 'Age',
        width: 80,
        sortable: false,
        filter: 'agNumberColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'city',
        headerName: 'City',
        width: 120,
        sortable: false,
        filter: 'agTextColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'country',
        headerName: 'Country',
        width: 120,
        sortable: false,
        filter: 'agTextColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      },
      {
        field: 'phone',
        headerName: 'Phone',
        width: 140,
        sortable: false,
        filter: 'agTextColumnFilter',
        cellClass: (params) => this.getCellClass(params)
      }
    ];

    // Generate lots of realistic row data
    const numberOfRows = 1000; // Much more data!
    this.rowData = [];
    
    // Mock data arrays for realistic generation
    const firstNames = [
      'John', 'Jane', 'Michael', 'Sarah', 'David', 'Lisa', 'Robert', 'Emily', 'James', 'Jessica',
      'William', 'Ashley', 'Richard', 'Amanda', 'Joseph', 'Stephanie', 'Thomas', 'Melissa', 'Charles', 'Nicole',
      'Christopher', 'Jennifer', 'Daniel', 'Elizabeth', 'Matthew', 'Helen', 'Anthony', 'Sandra', 'Mark', 'Donna',
      'Donald', 'Carol', 'Steven', 'Ruth', 'Paul', 'Sharon', 'Andrew', 'Michelle', 'Joshua', 'Laura',
      'Kenneth', 'Sarah', 'Kevin', 'Kimberly', 'Brian', 'Deborah', 'George', 'Dorothy', 'Timothy', 'Amy'
    ];
    
    const lastNames = [
      'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
      'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
      'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
      'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
      'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'
    ];
    
    const departments = [
      'Engineering', 'Marketing', 'Sales', 'Human Resources', 'Finance', 'Operations', 'IT Support',
      'Product Management', 'Customer Service', 'Legal', 'Research & Development', 'Quality Assurance',
      'Business Development', 'Administration', 'Procurement', 'Security', 'Training', 'Analytics'
    ];
    
    const positions = [
      'Software Engineer', 'Senior Developer', 'Product Manager', 'Marketing Specialist', 'Sales Representative',
      'HR Manager', 'Financial Analyst', 'Operations Manager', 'IT Specialist', 'Customer Success Manager',
      'Legal Counsel', 'Research Scientist', 'QA Engineer', 'Business Analyst', 'Administrative Assistant',
      'Security Officer', 'Training Coordinator', 'Data Analyst', 'Project Manager', 'Team Lead',
      'Director', 'Vice President', 'Consultant', 'Coordinator', 'Specialist', 'Associate', 'Manager'
    ];
    
    const cities = [
      'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego',
      'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco',
      'Indianapolis', 'Seattle', 'Denver', 'Washington', 'Boston', 'El Paso', 'Nashville', 'Detroit',
      'Oklahoma City', 'Portland', 'Las Vegas', 'Memphis', 'Louisville', 'Baltimore', 'Milwaukee', 'Albuquerque',
      'Tucson', 'Fresno', 'Sacramento', 'Kansas City', 'Long Beach', 'Mesa', 'Atlanta', 'Colorado Springs'
    ];
    
    const countries = [
      'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 'Japan', 'South Korea',
      'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Switzerland', 'Austria', 'Belgium', 'Italy', 'Spain',
      'Portugal', 'Ireland', 'Finland', 'New Zealand', 'Singapore', 'Hong Kong', 'Taiwan', 'Israel'
    ];
    
    for (let i = 0; i < numberOfRows; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const department = departments[Math.floor(Math.random() * departments.length)];
      const position = positions[Math.floor(Math.random() * positions.length)];
      const city = cities[Math.floor(Math.random() * cities.length)];
      const country = countries[Math.floor(Math.random() * countries.length)];
      
      // Generate realistic start date (within last 10 years)
      const startDate = new Date();
      startDate.setFullYear(startDate.getFullYear() - Math.floor(Math.random() * 10));
      startDate.setMonth(Math.floor(Math.random() * 12));
      startDate.setDate(Math.floor(Math.random() * 28) + 1);
      
      const row: RowData = {
        id: i + 1,
        firstName: firstName,
        lastName: lastName,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`,
        department: department,
        position: position,
        salary: Math.floor(Math.random() * 150000) + 40000, // $40k to $190k
        startDate: startDate.toLocaleDateString(),
        age: Math.floor(Math.random() * 40) + 22, // 22 to 62 years old
        city: city,
        country: country,
        phone: `+1-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`
      };
      
      this.rowData.push(row);
    }
  }
  
  private getCellClass(params: any): string {
    const rowIndex = params.node?.rowIndex;
    const colId = params.colDef?.field;
    const isSelected = rowIndex !== undefined && rowIndex !== null && colId && this.selectedCells.get(rowIndex) === colId;
    
    if (isSelected) {
      return 'cell-selected';
    }
    
    return '';
  }

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

  onCellClicked(event: CellClickedEvent) {
    if (!event.node || event.node.rowIndex === undefined || event.node.rowIndex === null || !event.colDef?.field) {
      return;
    }

    const rowIndex = event.node.rowIndex;
    const colId = event.colDef.field;
    
    const currentSelection = this.selectedCells.get(rowIndex);
    const isOnlySelection = this.selectedCells.size === 1 && currentSelection === colId;
    
    if (isOnlySelection) {
      this.selectedCells.clear();
    } else {
      this.selectedCells.clear();
      this.selectedCells.set(rowIndex, colId);
    }
    
    if (this.gridApi) {
      this.gridApi.refreshCells({ force: true });
    }
  }

  onHeaderClicked(event: ColumnHeaderClickedEvent) {
    if (!event.column || !('getColDef' in event.column) || !event.column.getColDef()?.field) {
      return;
    }

    const colId = event.column.getColDef().field!;
    
    const allRowsSelected = this.selectedCells.size === this.rowData.length && 
                           this.rowData.every((_, index) => this.selectedCells.get(index) === colId);
    
    if (allRowsSelected) {
      this.selectedCells.clear();
    } else {
      this.selectedCells.clear();
      this.rowData.forEach((_, index) => {
        this.selectedCells.set(index, colId);
      });
    }
    
    if (this.gridApi) {
      this.gridApi.refreshCells({ force: true });
    }
  }
}
