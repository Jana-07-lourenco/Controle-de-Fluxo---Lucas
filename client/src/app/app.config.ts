// app.config.ts — configuração global da aplicação
// Define os providers disponíveis para toda a app

import { ApplicationConfig } from '@angular/core'
import { provideRouter } from '@angular/router'
import { provideHttpClient, withInterceptors } from '@angular/common/http'

import { routes } from './app.routes'
import { authInterceptor } from './core/interceptors/auth-interceptor'

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // Habilita o HttpClient em toda a aplicação
    // withInterceptors injeta o JWT em toda requisição automaticamente
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
}