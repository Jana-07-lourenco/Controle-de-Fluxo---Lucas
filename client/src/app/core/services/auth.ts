// auth.ts — responsabilidade única: comunicação HTTP com a API de autenticação
// Não sabe que existe componente. Só faz chamadas e devolve observables.

import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, tap } from 'rxjs'

// Interface define o formato exato que a API devolve
interface AuthResponse {
  token: string
  user: {
    id: number
    name: string
    email: string
  }
}

@Injectable({
  providedIn: 'root' // disponível em toda a aplicação sem precisar declarar em módulo
})
export class AuthService {

  // URL base da API — em produção vira variável de ambiente
  private apiUrl = 'http://localhost:3000/api/auth'

  constructor(private http: HttpClient) {}

  register(name: string, email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, { name, email, password })
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        // tap executa um efeito colateral sem modificar o valor do observable
        // Aqui salva o token e os dados do usuário no localStorage após login bem sucedido
        tap(response => {
          localStorage.setItem('token', response.token)
          localStorage.setItem('user', JSON.stringify(response.user))
        })
      )
  }

  logout(): void {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token')
  }

  getCurrentUser() {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  }
}
