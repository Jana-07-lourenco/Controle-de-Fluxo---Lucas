// auth.middleware.js — responsabilidade única: verificar se o JWT é válido
// Fica na frente de toda rota protegida.
// Se o token for válido, deixa passar e injeta o usuário no req.
// Se não for, bloqueia com 401 antes de chegar na rota.

const jwt = require('jsonwebtoken')

function authMiddleware(req, res, next) {

  // O token vem no header Authorization no formato: "Bearer eyJhbG..."
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ error: 'Token não fornecido' })
  }

  // Separa "Bearer" do token em si
  const [, token] = authHeader.split(' ')

  if (!token) {
    return res.status(401).json({ error: 'Token malformado' })
  }

  try {
    // Verifica se o token foi gerado com o nosso JWT_SECRET
    // e se não está expirado
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Injeta os dados do usuário no req para as rotas usarem
    // Qualquer rota protegida acessa req.userId sem precisar decodificar de novo
    req.userId = decoded.id
    req.userEmail = decoded.email

    // Passa para o próximo middleware ou rota
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido ou expirado' })
  }
}

module.exports = authMiddleware