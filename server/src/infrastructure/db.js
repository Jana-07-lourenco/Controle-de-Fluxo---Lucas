const { Pool } = require('pg')

// Lê as variáveis diretamente — sem depender do dotenv aqui
// O dotenv já foi chamado no server.js antes de qualquer require
const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
})

pool.connect()
  .then(() => console.log('✅ PostgreSQL conectado'))
  .catch((err) => console.error('❌ Erro no banco:', err.message))

module.exports = pool