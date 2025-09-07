import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataInMemoryService {

  constructor() { }
  private meetings: any[] = [];
  private clients: any[] = [];

  addMeeting(meeting: any) {
    this.meetings.push(meeting);
    console.log('Meeting Added:', meeting);
  }

  getMeetings() {
    return this.meetings;
  }

  addClient(client: any) {
    this.clients.push(client);
    console.log('Client Added:', client);
  }

  getClients() {
    return this.clients;
  }  
}