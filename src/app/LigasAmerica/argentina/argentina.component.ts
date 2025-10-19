import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-argentina',
  imports: [],
  templateUrl: './argentina.component.html',
  styleUrl: './argentina.component.scss'
})
export class ArgentinaComponent {

   constructor(private router: Router) {}

   volverInicio() {
    this.router.navigate(['/']);
  }
}
