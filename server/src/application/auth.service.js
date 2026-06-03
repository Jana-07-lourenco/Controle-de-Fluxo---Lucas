// auth.service.js — lógica de negócio de autenticação
// Não sabe que Express existe. Recebe dados, processa, devolve resultado.

const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const pool = require('../infrastructure/db')

// Cadastra novo usuário no banco
async function register(name, email, password) {

  // Verifica se o e-mail já está cadastrado
  const existing = await pool.query(
    'SELECT id FROM users WHERE email = $1',
    [email]
  )

  if (existing.rows.length > 0) {
    throw new Error('E-mail já cadastrado')
  }

  // Nunca salvar senha em texto puro
  // bcrypt gera um hash irreversível — nem o banco sabe a senha real
  const passwordHash = await bcrypt.hash(password, 10)

  const result = await pool.query(
    'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
    [name, email, passwordHash]
  )

  return result.rows[0]
}

// Autentica usuário e devolve JWT
async function login(email, password) {

  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  )

  if (result.rows.length === 0) {
    // Mesma mensagem para e-mail ou senha errados
    // Nunca revelar qual dos dois está errado — segurança básica
    throw new Error('Credenciais inválidas')
  }

  const user = result.rows[0]

  // Compara a senha digitada com o hash salvo no banco
  const passwordMatch = await bcrypt.compare(password, user.password_hash)

  if (!passwordMatch) {
    throw new Error('Credenciais inválidas')
  }

  // JWT carrega o id e email do usuário — o middleware vai usar isso
  // para identificar quem está fazendo cada requisição
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email }
  }
}

module.exports = { register, login }