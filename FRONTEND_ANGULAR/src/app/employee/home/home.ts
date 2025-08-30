// import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
// import { MatButtonModule } from '@angular/material/button';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatTableDataSource, MatTableModule } from '@angular/material/table';
// import { Employee } from '../employee';
// import { EmployeeService } from '../employee.service';
// import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
// import { MatDialog } from '@angular/material/dialog';

// @Component({
//   selector: 'app-home',
//   imports: [MatFormFieldModule,MatInputModule,MatButtonModule,MatTableModule,MatPaginatorModule],
//   templateUrl: './home.html',
//   styleUrl: './home.css'
// })
// export class Home implements AfterViewInit{
//   displayedColumns = ['id', 'name', 'email', 'salary'];
//   dataSource = new MatTableDataSource<Employee>();

//   constructor(private employeeService:EmployeeService){}

//   name:String='';
//   email:String='';
//   salary:any=undefined;
//   employee:Employee={
//     id:0,
//     name:'',
//     email:'',
//     salary:this.salary
//   }
//   employees:Employee[]=[];
//   filteredEmployees:Employee[]=[];
//   @ViewChild(MatPaginator) paginator: any;
//   readonly dialogue=inject(MatDialog);
//   ngAfterViewInit(): void {
//     this.employeeService.fetchAllEmployees().subscribe((data)=>{
//       this.employees=data;
//       this.dataSource = new MatTableDataSource<Employee>(data);
//       this.dataSource.paginator = this.paginator; 
//     })
//   }

//   //This function will help us to search employees
//   searchEmployee(input:any){
//     this.filteredEmployees=this.employees.filter(item=>item.name.toLowerCase().includes(input.toLowerCase()) || 
//   item.email.toLowerCase().includes(input.toLowerCase()) ||
//   item.salary.toString().includes(input));

//   this.dataSource = new MatTableDataSource<Employee>(this.filteredEmployees);

//   }

//   openDialog(employee:Employee):void{
//     const dialogRef=this.dialog.open(EmployeeFormComponent,{
//       data:employee
//     });
//     dialogRef.afterClosed().subscribe(result=>{
//       if(result!==undefined){
//         this.employee.id=result.id;
//         this.employee.name=result.name;
//         this.employee.email=result.email;
//         this.employee.salary=result.salary;
//       }
//     })
//   }
// }

import { AfterViewInit, Component, inject, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { EmployeeFormComponent } from '../../employee-form/employee-form.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,MatIconModule
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css']   // ✅ corrected
})
export class Home implements AfterViewInit {
  displayedColumns = ['id', 'name', 'email', 'salary','edit','delete'];
  dataSource = new MatTableDataSource<Employee>();

  constructor(private employeeService: EmployeeService) {}

  name: string = '';
  email: string = '';
  salary: any = undefined;

  employee: Employee = {
    id: 0,
    name: '',
    email: '',
    salary: this.salary
  };

  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator; // ✅ typed correctly

  readonly dialog = inject(MatDialog); // ✅ renamed

  ngAfterViewInit(): void {
    this.employeeService.fetchAllEmployees().subscribe((data) => {
      this.employees = data;
      this.dataSource = new MatTableDataSource<Employee>(data);
      this.dataSource.paginator = this.paginator;
    });
   
  }

  deleteEmployee(id:Number){
    const isConfirmed=window.confirm("Are you sure you want to delete");
    if(isConfirmed){
    this.employeeService.deleteEmployee(id).subscribe(data=>{
      this.employees=this.employees.filter(item=>item.id!=id);
    })
    window.location.reload();
  }
  }

  // Search functionality
  searchEmployee(input: any) {
    this.filteredEmployees = this.employees.filter(
      (item) =>
        item.name.toLowerCase().includes(input.toLowerCase()) ||
        item.email.toLowerCase().includes(input.toLowerCase()) ||
        item.salary.toString().includes(input)
    );

    this.dataSource = new MatTableDataSource<Employee>(this.filteredEmployees);
    this.dataSource.paginator = this.paginator; // ✅ keep pagination working after search
  }

  // ⚠️ Works only if EmployeeFormComponent exists
  openDialog(employee: Employee): void {
    const dialogRef = this.dialog.open(EmployeeFormComponent, {
      data: employee
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result !== undefined) {
        this.employee = result;
      }
    });
  }
}


