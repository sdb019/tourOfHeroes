
import { Component } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { MessageService } from '../message.service';

@Component({
  standalone: true,
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.css'],
  imports: [NgIf, NgFor]
})
export class MessagesComponent {
  constructor(public messageService: MessageService) {}
}
