// auth-interceptor.ts — injeta o token JWT em toda requisição HTTP
// Sem isso, toda chamada para a API seria bloqueada com 401

import { HttpInterceptorFn } from '@angular/common/http'

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Busca o token salvo no localStorage após o login
  const token = localStorage.getItem('token')

  // Se não tem token, deixa a requisição passar sem modificar
  // Isso cobre as rotas públicas: /login e /register
  if (!token) {
    return next(req)
  }

  // Clona a requisição adicionando o header Authorization
  // Requisições HTTP são imutáveis — por isso precisa clonar
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  })

  return next(authReq)
}
