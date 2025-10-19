import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LigaService } from '../servicios/liga.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent{
 title = 'SoccerWEB';
  ///Ligas de America
  LigasAmerica: {nombre: string, codigo: string} [] = [ 
    {nombre: "Liga Betplay", codigo: "co"},
    {nombre: "Liga MX", codigo: "mx"},
    {nombre: "Brasileirao", codigo: "br"}, 
    {nombre: "Primera División de Argentina", codigo: "ar"},
    {nombre: "Ligapro Ecuabet", codigo: "ec"}, 
    { nombre: "Liga de Primera(Chi)", codigo: "cl" },
    { nombre: "Liga 1(Per)", codigo: "pe" },
    { nombre: "Liga AUF(Uru)", codigo: "uy" },
    { nombre: "Primera División de Paraguay", codigo: "py" },
    { nombre: "Liga FUTVE", codigo: "ve" },
    { nombre: "Liga Bolivia", codigo: "bo" }];

  

  ///Ligas de Europa
  LigasEuropa: {name: string, code: string} [] = [
    {name:"Eredivisie" , code: "nl"},
    {name: "Laliga" , code: "es"},
    {name: "Premier League", code: "gb"},
    {name: "Serie A", code: "it"},
    {name: "Ligue one", code: "mf"},
    {name: "Bundesliga", code: "de"},
    {name: "Liga NOS", code: "pt"},
    {name: "Super liga de Grecia", code: "gr"},
    {name: "Chance liga", code: "cz"},
    {name: "Belgian Pro League", code: "be"},
    {name: "Super liga de Turquia", code: "tr"}];

    constructor(private router: Router) {}


    navegarALiga(codigo: string) {
  if (codigo === 'co') {
    this.router.navigate(['/liga-betplay']);
  }
  if (codigo === 'mx') {
    this.router.navigate(['/liga-mx']);
  }
  if (codigo === 'br') {
    this.router.navigate(['/Brasileirao']);
  }
  if (codigo === 'ar') {
    this.router.navigate(['/Argentina']);
  }
  if (codigo === 'bo') {
    this.router.navigate(['/bolivia']);
  }
  if (codigo === 'cl') {
    this.router.navigate(['/Chile']);
  }
  if (codigo === 'ec') {
    this.router.navigate(['/liga-pro']);
  }
  if (codigo === 'pe') {
    this.router.navigate(['/liga1']);
  }
  if (codigo === 'uy') {
    this.router.navigate(['/liga-auf']);
  }
  if (codigo === 'py') {
    this.router.navigate(['/Paraguay']);
  }
  if (codigo === 've') {
    this.router.navigate(['/futve']);
  }


}


 navegarEU(code: string) {
  if (code === 'nl') {
    this.router.navigate(['/eredivisie']);
  }
  if (code === 'es') {
    this.router.navigate(['/laliga']);
  }
  if (code === 'gb') {
    this.router.navigate(['/Premier-league']);
  }
  if (code === 'it') {
    this.router.navigate(['/Serie-a']);
  }
  if (code === 'mf') {
    this.router.navigate(['/ligue-one']);
  }
  if (code === 'de') {
    this.router.navigate(['/bundesliga']);
  }
  if (code === 'pt') {
    this.router.navigate(['/liga-nos']);
  }
  if (code === 'gr') {
    this.router.navigate(['/grecia']);
  }
  if (code === 'be') {
    this.router.navigate(['/belgian-pro-league']);
  }
  if (code === 'tr') {
    this.router.navigate(['/Super-liga-turca']);
  }
  if (code === 'cz') {
    this.router.navigate(['/chance-liga']);
  }


}
}

