import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '', // Quando a rota for apenas /tabs, este componente será o "pai"
    component: TabsPage,
    children: [ // E estas serão as rotas "filhas", carregadas dentro dele
      {
        path: 'principal', // Rota: /tabs/principal
        loadComponent: () => import('../principal/principal.page').then(m => m.PrincipalPage),
      },
      {
        path: 'mapa', // Rota: /tabs/mapa
        loadComponent: () => import('../mapa/mapa.page').then(m => m.MapaPage),
      },
      {
        path: 'calendario', // Rota: /tabs/calendario
        loadComponent: () => import('../calendario/calendario.page').then(m => m.CalendarioPage),
      },
      {
        path: '',
        redirectTo: 'principal', // Se alguém acessar só /tabs, redireciona para a aba principal
        pathMatch: 'full',
      },
    ],
  },
];