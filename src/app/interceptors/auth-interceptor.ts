import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ApiService } from '../services/api';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Injetar o ApiService para podermos usar os seus métodos
  const apiService = inject(ApiService);
  const token = apiService.obterToken(); // Pegar o token que está guardado

  // Se não houver token, simplesmente deixa a requisição passar como está
  if (!token) {
    return next(req);
  }

  // Se houver um token, clona a requisição original...
  const cloneReq = req.clone({
    // ...e adicionar o cabeçalho de autorização
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  // Envia a requisição clonada (com o token) em vez da original
  return next(cloneReq);
};
