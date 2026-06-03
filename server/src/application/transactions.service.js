// transactions.service.js — lógica de negócio de transações
// Não sabe que Express existe. Recebe dados, processa, devolve resultado.

const pool = require('../infrastructure/db')

// Lista todas as transações do usuário com filtro opcional por mês/ano
async function listTransactions(userId, month, year) {
  let query = `
    SELECT id, description, amount, type, category, date, created_at
    FROM transactions
    WHERE user_id = $1
  `
  const params = [userId]

  // Filtro de mês e ano é opcional — se não vier, retorna tudo
  if (month && year) {
    query += ` AND EXTRACT(MONTH FROM date) = $2 AND EXTRACT(YEAR FROM date) = $3`
    params.push(month, year)
  }

  query += ` ORDER BY date DESC`

  const result = await pool.query(query, params)
  return result.rows
}

// Cria nova transação
async function createTransaction(userId, description, amount, type, category, date) {
  const result = await pool.query(
    `INSERT INTO transactions (user_id, description, amount, type, category, date)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId, description, amount, type, category, date]
  )
  return result.rows[0]
}

// Deleta transação — só deixa deletar se for do próprio usuário
async function deleteTransaction(transactionId, userId) {
  const result = await pool.query(
    `DELETE FROM transactions
     WHERE id = $1 AND user_id = $2
     RETURNING id`,
    [transactionId, userId]
  )

  // Se não deletou nada, a transação não existe ou é de outro usuário
  if (result.rows.length === 0) {
    throw new Error('Transação não encontrada')
  }

  return { deleted: true }
}

// Retorna resumo financeiro do mês — usado pela IA depois
async function getMonthlySummary(userId, month, year) {
  const result = await pool.query(
    `SELECT
       type,
       category,
       SUM(amount) as total
     FROM transactions
     WHERE user_id = $1
       AND EXTRACT(MONTH FROM date) = $2
       AND EXTRACT(YEAR FROM date) = $3
     GROUP BY type, category
     ORDER BY type, total DESC`,
    [userId, month, year]
  )
  return result.rows
}

module.exports = { listTransactions, createTransaction, deleteTransaction, getMonthlySummary }