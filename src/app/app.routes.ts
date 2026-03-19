import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Contact } from './contact/contact';
import { DetailEleve } from './detail-eleve/detail-eleve';
import { Eleves } from './eleves/eleves';
import { AjouteEleve } from './ajoute-eleve/ajoute-eleve';

export const routes: Routes = [
    {path: '',component: Accueil},
    {path: 'contact',component:Contact},
    {path:'eleves',component:Eleves},
    {path:'eleves/:id',component:DetailEleve},
    {path:'ajout-eleve',component:AjouteEleve}
];
