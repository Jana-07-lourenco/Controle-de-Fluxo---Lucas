// dashboard.ts — tela principal do app
// Busca resumo financeiro e últimas transações ao carregar

import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { Router, RouterLink } from '@angular/router'
import { TransactionsService, Transaction, MonthlySummary } from '../../core/services/transactions'
import { AuthService } from '../../core/services/auth'

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {

  user: any = null
  transactions: Transaction[] = []
  summary: MonthlySummary[] = []
  loading = true

  currentMonth = new Date().getMonth() + 1
  currentYear = new Date().getFullYear()

  constructor(
    private transactionsService: TransactionsService,
    private authService: AuthService,
    private router: Router
  ) {}

 ngOnInit(): void {
  this.user = this.authService.getCurrentUser()
  this.loadData()
}

  loadData(): void {
    this.transactionsService.getTransactions(this.currentMonth, this.currentYear)
      .subscribe({
        next: (res) => {
          this.transactions = res.transactions
          this.loading = false
        },
        error: () => {
          this.loading = false
        }
      })

    this.transactionsService.getMonthlySummary(this.currentMonth, this.currentYear)
      .subscribe({
        next: (res) => { this.summary = res.summary }
      })
  }

  // Calcula totais a partir das transações
  get totalIncome(): number {
    return this.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0)
  }

  get totalExpense(): number {
    return this.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0)
  }

  get balance(): number {
    return this.totalIncome - this.totalExpense
  }

  // Formata valor para BRL
  formatCurrency(value: number): string {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  toNumber(value: any): number {
  return Number(value)
}

  logout(): void {
    this.authService.logout()
    this.router.navigate(['/login'])
  }
}
