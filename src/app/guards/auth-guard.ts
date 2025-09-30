import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ApiService } from '../services/api'; //Importar o serviço de API

export const authGuard: CanActivateFn = (route, state) => {
  // Injetar as ferramentas que precisa: o ApiService e o Router
  const apiService = inject(ApiService);
  const router = inject(Router);

  // Verificar se existe um token guardado
  if (apiService.obterToken()) {
    // Se houver um token, o "segurança" permite a passagem.
    return true;
  } else {
    // Se NÃO houver um token, o "segurança" barra a passagem...
    // ...e redireciona o utilizador para a página de login.
    router.navigate(['/login']);
    return false;
  }
};