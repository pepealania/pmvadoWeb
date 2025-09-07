import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataInMemoryService } from '../data-in-memory.service';

@Component({
  selector: 'app-client-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './client-create.component.html',
  styleUrls: ['./client-create.component.css']
})
export class ClientCreateComponent {
  client = {
    name: '',
    email: '',
    address: '',
    password: '',
    repeatPassword: ''
  };

  constructor(private dataService: DataInMemoryService) {}

  registerClient() {
    if (this.client.password !== this.client.repeatPassword) {
      alert('Passwords do not match!');
      return;
    }

    this.dataService.addClient(this.client);
    alert('Client Registered!');
    this.client = { name: '', email: '', address: '', password: '', repeatPassword: '' };
  }
}