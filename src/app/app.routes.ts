// import { Routes } from '@angular/router';

// import { Login } from './pages/login/login';
// import { PokedexComponent } from './pages/pokedex/pokedex';
// import { DashboardComponent } from './pages/dashboard/dashboard';
// import { MainComponent } from './layouts/main/main'; // 1. Importe o Layout

// export const routes: Routes = [
//   // Rota que NÃO usa o layout principal
//   { path: 'login', component: Login },

//   // Rota "pai" que usa o nosso MainComponent como molde
//   {
//     path: '',
//     component: MainComponent,
//     // As rotas abaixo serão renderizadas DENTRO do <router-outlet> do MainComponent
//     children: [
//       { path: 'pokedex', component: PokedexComponent },
//       { path: 'dashboard', component: DashboardComponent },
//       // A rota principal autenticada agora redireciona para a Pokédex
//       { path: '', redirectTo: '/pokedex', pathMatch: 'full' }
//     ]
//   },

//   // Rota de fallback caso a URL não corresponda a nada
//   { path: '**', redirectTo: '/login' }
// ];

import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { PokedexComponent } from './pages/pokedex/pokedex';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { MainComponent } from './layouts/main/main';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: MainComponent,
    canActivate: [authGuard], // Coloque o "segurança" a proteger esta rota e todas as suas filhas
    children: [
      { path: 'pokedex', component: PokedexComponent },
      { path: 'dashboard', component: DashboardComponent },
      // Corrigindo o redirecionamento para não usar a barra inicial
      { path: '', redirectTo: 'pokedex', pathMatch: 'full' }
    ]
  },
  // Rota de fallback caso a URL não corresponda a nada
  { path: '**', redirectTo: 'login' }
];