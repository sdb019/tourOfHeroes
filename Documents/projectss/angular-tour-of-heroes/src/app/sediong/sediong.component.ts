import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BtncomponentComponent } from '../btncomponent/btncomponent.component';

@Component({
  selector: 'app-sediong',
  standalone: true,
  imports: [RouterLink, BtncomponentComponent],
  templateUrl: './sediong.component.html',
  styleUrl: './sediong.component.css',
})
export class SediongComponent {
  ngOnInit(): void {
    console.log('mounted')
  }
}
