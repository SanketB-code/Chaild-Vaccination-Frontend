import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-hospital-layout',
  standalone: true,
  imports: [RouterLink,RouterOutlet],
  templateUrl: './hospital-layout.component.html',
  styleUrl: './hospital-layout.component.css'
})
export class HospitalLayoutComponent {

}
