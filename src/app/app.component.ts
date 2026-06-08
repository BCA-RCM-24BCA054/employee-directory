import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  employees = [
    { id: 101, name: 'Rahul Sharma', department: 'IT' },
    { id: 102, name: 'Priya Das', department: 'HR' },
    { id: 103, name: 'Amit Kumar', department: 'Finance' },
    { id: 104, name: 'Sneha Patel', department: 'Marketing' },
    { id: 105, name: 'Ananya Roy', department: 'Design' },
    { id: 106, name: 'Vikram Singh', department: 'Development' }
  ];

}