import { AppComponent } from "./app.component";
import { HomeComponent } from "./home/home.component";
import { LigaBetplayComponent } from "./LigasAmerica/liga-betplay/liga-betplay.component";
import { Routes } from '@angular/router';
import { LoginComponent } from "./login/login.component";
import { ProductosComponent } from "./productos/productos.component";
import { LigaMXComponent } from "./LigasAmerica/liga-mx/liga-mx.component";
import { BrasileiraoComponent } from "./LigasAmerica/brasileirao/brasileirao.component";
import { ArgentinaComponent } from "./LigasAmerica/argentina/argentina.component";
import { ParaguayComponent } from "./LigasAmerica/paraguay/paraguay.component";
import { ChileComponent } from "./LigasAmerica/chile/chile.component";
import { LigaAUFComponent } from "./LigasAmerica/liga-auf/liga-auf.component";
import { FUTVEComponent } from "./LigasAmerica/futve/futve.component";
import { Liga1Component } from "./LigasAmerica/liga1/liga1.component";
import { BoliviaComponent } from "./LigasAmerica/bolivia/bolivia.component";
import { LigaProComponent } from "./LigasAmerica/liga-pro/liga-pro.component";
import { PremierLeagueComponent } from "./LigasEuropea/premier-league/premier-league.component";
import { BelgianProLeagueComponent } from "./LigasEuropea/belgian-pro-league/belgian-pro-league.component";
import { BundesligaComponent } from "./LigasEuropea/bundesliga/bundesliga.component";
import { ChanceLigaComponent } from "./LigasEuropea/chance-liga/chance-liga.component";
import { EredivisieComponent } from "./LigasEuropea/eredivisie/eredivisie.component";
import { GreciaComponent } from "./LigasEuropea/grecia/grecia.component";
import { LigaNosComponent } from "./LigasEuropea/liga-nos/liga-nos.component";
import { SerieAComponent } from "./LigasEuropea/serie-a/serie-a.component";
import { SuperLigaTurcaComponent } from "./LigasEuropea/super-liga-turca/super-liga-turca.component";
import { LigueOneComponent } from "./LigasEuropea/ligue-one/ligue-one.component";
import { LaligaComponent } from "./LigasEuropea/laliga/laliga.component";


// --------------------- ROUTES ------------------------


export const routes: Routes = [
     { path: 'home', component: HomeComponent }, 
    { path: 'login', component: LoginComponent },
  { path: 'productos', component: ProductosComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },


  //---------------------LIGAS AMERICAS ------------------
  { path: 'liga-betplay', component: LigaBetplayComponent },
   { path: 'liga-mx', component: LigaMXComponent },
   { path: 'Brasileirao', component: BrasileiraoComponent },
   { path: 'Argentina', component: ArgentinaComponent },
   { path: 'bolivia', component: BoliviaComponent },
   { path: 'Paraguay', component: ParaguayComponent },
   { path: 'Chile', component: ChileComponent },
   { path: 'liga-auf', component: LigaAUFComponent },
   { path: 'futve', component: FUTVEComponent},
   { path: 'liga1', component: Liga1Component },
   { path: 'liga-pro', component: LigaProComponent},


   //------------------LIGAS EUROPEAS---------------------
   { path: 'Premier-league', component: PremierLeagueComponent},
   { path: 'belgian-pro-league', component: BelgianProLeagueComponent},
   { path: 'bundesliga', component: BundesligaComponent},
   { path: 'chance-liga', component: ChanceLigaComponent},
   { path: 'eredivisie', component: EredivisieComponent},
   { path: 'grecia', component: GreciaComponent},
   { path: 'liga-nos', component: LigaNosComponent},
   { path: 'ligue-one', component: LigueOneComponent},
   { path: 'Serie-a', component: SerieAComponent},
   { path: 'Super-liga-turca', component: SuperLigaTurcaComponent},
   { path: 'laliga', component: LaligaComponent},
];

