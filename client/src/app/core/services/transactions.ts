// transactions.ts — comunicação HTTP com a API de transações

import { Injectable } from '@angular/core'
import { HttpClient, HttpParams } from '@angular/common/http'
import { Observable } from 'rxjs'

// Interfaces espelham exatamente o que a API devolve
export interface Transaction {
  id: number
  description: string
  amount: number
  type: 'income' | 'expense'
  category: string
  date: string
  created_at: string
}

export interface MonthlySummary {
  type: string
  category: string
  total: number
}

@Injectable({
  providedIn: 'root'
})
export class TransactionsService {

  private apiUrl = 'http://localhost:3000/api/transactions'

  constructor(private http: HttpClient) {}

  // Busca transações com filtro opcional de mês e ano
  getTransactions(month?: number, year?: number): Observable<{ transactions: Transaction[] }> {
    let params = new HttpParams()

    if (month && year) {
      params = params.set('month', month).set('year', year)
    }

    return this.http.get<{ transactions: Transaction[] }>(this.apiUrl, { params })
  }

  // Cria nova transação
  createTransaction(data: {
    description: string
    amount: number
    type: 'income' | 'expense'
    category: string
    date: string
  }): Observable<{ transaction: Transaction }> {
    return this.http.post<{ transaction: Transaction }>(this.apiUrl, data)
  }

  // Deleta transação por id
  deleteTransaction(id: number): Observable<{ deleted: boolean }> {
    return this.http.delete<{ deleted: boolean }>(`${this.apiUrl}/${id}`)
  }

  // Busca resumo financeiro do mês — vai alimentar a IA
  getMonthlySummary(month: number, year: number): Observable<{ summary: MonthlySummary[] }> {
    const params = new HttpParams().set('month', month).set('year', year)
    return this.http.get<{ summary: MonthlySummary[] }>(`${this.apiUrl}/summary`, { params })
  }
}
