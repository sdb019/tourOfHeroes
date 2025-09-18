import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-btncomponent',
  standalone: true,
  imports: [],
  templateUrl: './btncomponent.component.html',
  styleUrl: './btncomponent.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'btncomponent'}
})
export class BtncomponentComponent {
  @Input()  title: string = ''
  // title = 'Button'

    @Output() clicked = new EventEmitter<void>();

}
