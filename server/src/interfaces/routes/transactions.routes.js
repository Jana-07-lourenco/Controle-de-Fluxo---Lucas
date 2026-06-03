// transactions.routes.js — porta de entrada HTTP para transações
// Valida dados, chama o serviço, devolve resposta.
// O authMiddleware protege todas as rotas desse arquivo.

const express = require('express')
const router = express.Router()
const authMiddleware = require('../middlewares/auth.middleware')
const transactionsService = require('../../application/transactions.service')

// Todas as rotas desse arquivo exigem token válido
router.use(authMiddleware)

// GET /api/transactions?month=6&year=2025
router.get('/', async (req, res) => {
  const { month, year } = req.query

  try {
    const transactions = await transactionsService.listTransactions(
      req.userId,
      month,
      year
    )
    return res.status(200).json({ transactions })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
})

// POST /api/transactions
router.post('/', async (req, res) => {
  const { description, amount, type, category, date } = req.body

  if (!description || !amount || !type || !category) {
    return res.status(400).json({ error: 'Descrição, valor, tipo e categoria são obrigatórios' })
  }

  if (!['income', 'expense'].includes(type)) {
    return res.status(400).json({ error: 'Tipo deve ser income ou expense' })
  }

  try {
    const transaction = await transactionsService.createTransaction(
      req.userId,
      description,
      amount,
      type,
      category,
      date || new Date()
    )
    return res.status(201).json({ transaction })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
})

// DELETE /api/transactions/:id
router.delete('/:id', async (req, res) => {
  try {
    const result = await transactionsService.deleteTransaction(
      req.params.id,
      req.userId
    )
    return res.status(200).json(result)
  } catch (err) {
    return res.status(404).json({ error: err.message })
  }
})

// GET /api/transactions/summary?month=6&year=2025
router.get('/summary', async (req, res) => {
  const { month, year } = req.query

  if (!month || !year) {
    return res.status(400).json({ error: 'Mês e ano são obrigatórios' })
  }

  try {
    const summary = await transactionsService.getMonthlySummary(
      req.userId,
      month,
      year
    )
    return res.status(200).json({ summary })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
})

module.exports = router