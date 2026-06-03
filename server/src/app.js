const express = require('express')
const cors = require('cors')

const authRoutes = require('./interfaces/routes/auth.routes')
const transactionsRoutes = require('./interfaces/routes/transactions.routes')

const app = express()

app.use(express.json())
app.use(cors({ origin: 'http://localhost:4200' }))

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'FinDash API rodando' })
})

app.use('/api/auth', authRoutes)
app.use('/api/transactions', transactionsRoutes)

module.exports = app