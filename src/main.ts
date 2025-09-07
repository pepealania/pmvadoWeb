import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { ClientCreateComponent } from './app/client-create/client-create.component';
import { ClientMeetingsComponent } from './app/client-meetings/client-meetings.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', redirectTo: '/meeting', pathMatch: 'full' },
      { path: 'meeting', component: ClientMeetingsComponent },
      { path: 'client', component: ClientCreateComponent }
    ])
  ]
});


