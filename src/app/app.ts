import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CarList } from './features/cars/pages/car-list/car-list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { AuthCustomService } from './core/auth/authCustom.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CarList,
    MatToolbarModule,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularWS');

  protected auth = inject(AuthCustomService);
}