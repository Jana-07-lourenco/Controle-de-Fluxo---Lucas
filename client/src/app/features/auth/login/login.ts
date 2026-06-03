// login.ts — componente de login
// Responsabilidade: capturar email/senha e chamar o AuthService

import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { Router, RouterLink } from '@angular/router'
import { AuthService } from '../../../core/services/auth'

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {

  email = ''
  password = ''
  error = ''
  loading = false

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    // Limpa erro anterior
    this.error = ''
    this.loading = true

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        // Login bem sucedido — redireciona para dashboard
        this.router.navigate(['/dashboard'])
      },
      error: (err) => {
        this.error = err.error?.error || 'Erro ao fazer login'
        this.loading = false
      }
    })
  }
}