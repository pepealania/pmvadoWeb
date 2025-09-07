import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataInMemoryService } from '../data-in-memory.service';

@Component({
  selector: 'app-client-meetings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './client-meetings.component.html',
  styleUrls: ['./client-meetings.component.css']
})
export class ClientMeetingsComponent {
  meeting = {
    topic: '',
    peopleCount: 0,
    startTime: ''
  };

  constructor(private dataService: DataInMemoryService) {}

  createMeeting() {
    this.dataService.addMeeting(this.meeting);
    alert('Meeting Scheduled!');
    this.meeting = { topic: '', peopleCount: 0, startTime: '' };
  }
}
