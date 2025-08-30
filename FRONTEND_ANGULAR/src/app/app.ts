// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { EmployeeFormComponent } from './employee-form/employee-form.component';
// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet,EmployeeFormComponent],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('employee-web');
// }

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatDialogModule } from '@angular/material/dialog';
import { EmployeeFormComponent } from './employee-form/employee-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatDialogModule, EmployeeFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('employee-web');
}

