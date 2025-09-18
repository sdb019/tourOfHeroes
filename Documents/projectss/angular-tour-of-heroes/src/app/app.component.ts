import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MessagesComponent } from './messages/messages.component';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [RouterOutlet, MessagesComponent, RouterModule] 
})
export class AppComponent {
  title = 'Tour of Heroes';
}
