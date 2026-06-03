// auth.routes.js — responsabilidade única: receber requisições HTTP de autenticação
// Valida se os dados vieram. Chama o serviço. Devolve resposta.
// Não tem lógica de negócio aqui.

const express = require('express')
const router = express.Router()
const authService = require('../../application/auth.service')

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body

  // Validação básica — não chama o serviço com dados faltando
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nome, e-mail e senha são obrigatórios' })
  }

  try {
    const user = await authService.register(name, email, password)
    return res.status(201).json({ user })
  } catch (err) {
    return res.status(400).json({ error: err.message })
  }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'E-mail e senha são obrigatórios' })
  }

  try {
    const result = await authService.login(email, password)
    return res.status(200).json(result)
  } catch (err) {
    return res.status(401).json({ error: err.message })
  }
})

module.exports = router