//rutas un navegador
import { Routes } from '@angular/router';
import { CatalogoComponent } from './pages/catalogo/catalogo.component';
import { ReservasComponent } from './pages/reservas/reservas.component';





export const routes: Routes = [

  { path: 'catalogo', component: CatalogoComponent },
  { path: 'mis-reservas', component: ReservasComponent },
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' }


];
