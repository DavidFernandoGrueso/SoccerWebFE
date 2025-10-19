import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';



@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})



export class AppComponent {
  mostrarBotonVolver = true;
  blogin = true;
  title = 'SoccerWeb';

  constructor(private router: Router) {
  this.router.events.pipe(
    filter(event => event instanceof NavigationEnd)
  ).subscribe((event: any) => {
    // El botón de "volver al menú" no aparece en login ni en home
    this.mostrarBotonVolver = !(event.url === '/login' || event.url === '/home');

    // El botón de salir no aparece en login
    this.blogin = event.url !== '/login';
  });
}


  volverInicio() {
    this.router.navigate(['/home']);
  }

  Inicio() {
    this.router.navigate(['/login']);
  }

 
}

 
