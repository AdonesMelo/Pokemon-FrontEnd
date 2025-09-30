import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
// Importe as novas funcionalidades
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
// Importe o nosso intercetor
import { authInterceptor } from './interceptors/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // linha para registar o intercetor
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};