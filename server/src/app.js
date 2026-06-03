// app.js — responsabilidade única: configurar o Express
// Define middlewares e rotas. Não sabe que porta vai rodar — isso é do server.js

const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

// Middleware: transforma o body das requisições de JSON bruto para objeto JS
// Sem isso, req.body chega undefined em toda rota POST/PUT
app.use(express.json())

// Middleware: libera o Angular (porta 4200) para falar com essa API (porta 3000)
// Sem cors, o navegador bloqueia a requisição por segurança
app.use(cors({
  origin: 'http://localhost:4200'
}))

// Rota de health check — confirma que o servidor está vivo
// Recrutador abre a URL e vê {"status":"ok"} — servidor funcionando
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'FinDash API rodando' })
})

// Rotas da aplicação — vamos adicionar conforme construirmos
// app.use('/api/transactions', transactionsRoutes)
// app.use('/api/auth', authRoutes)

module.exports = app