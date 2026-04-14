import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-parent-layout',
  standalone: true,
  imports: [RouterLink,RouterOutlet],
  templateUrl: './parent-layout.component.html',
  styleUrl: './parent-layout.component.css'
})
export class ParentLayoutComponent {

}
