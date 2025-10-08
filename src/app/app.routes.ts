import { Routes } from '@angular/router';

export const routes: Routes = [
  // 1. Rota inicial agora aponta para o fluxo de login/cadastro
  {
    path: '',
    redirectTo: 'login', // Ou 'cadastro', se preferir
    pathMatch: 'full',
  },
  // 2. Rotas do fluxo de autenticação
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'cadastro',
    loadComponent: () => import('./pages/cadastro/cadastro.page').then( m => m.CadastroPage)
  },
  {
    path: 'cadastro-cliente',
    loadComponent: () => import('./pages/cadastro-cliente/cadastro-cliente.page').then( m => m.CadastroClientePage)
  },
  {
    path: 'cadastro-profissional',
    loadComponent: () => import('./pages/cadastro-profissional/cadastro-profissional.page').then( m => m.CadastroProfissionalPage)
  },
  // 3. Rota principal para a seção de abas (área logada)
  {
    path: 'tabs',
    // Usa 'loadChildren' para carregar o arquivo de rotas das abas
    loadChildren: () => import('./pages/tabs/tabs.routes').then( m => m.routes)
  },
];