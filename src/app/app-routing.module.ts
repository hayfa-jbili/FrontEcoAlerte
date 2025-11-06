import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
   { path: 'capteurs', loadChildren: () => import('./features/capteurs/capteurs.module').then(m => m.CapteursModule) },
  { path: 'geolocalisation', loadChildren: () => import('./features/geolocalisation/geolocalisation.module').then(m => m.GeolocalisationModule) },
  { path: 'alertnotification', loadChildren: () => import('./features/alertnotification/alertnotification.module').then(m => m.AlertnotificationModule) },
  { path: '', redirectTo: '/capteurs', pathMatch: 'full' },
  { path: '**', redirectTo: '/capteurs' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
