const express = require('express')
const cors = require('cors')

const authRoutes = require('./interfaces/routes/auth.routes')

const app = express()

app.use(express.json())
app.use(cors({ origin: 'http://localhost:4200' }))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'FinDash API rodando' })
})

// Rotas
app.use('/api/auth', authRoutes)

module.exports = app