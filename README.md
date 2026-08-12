# Controle de Fluxo — Lucas

Controle de fluxo para facilitar o registro e a visualização de despesas e rendas. Aplicação simples em HTML, CSS e JavaScript para acompanhar transações, calcular saldo e filtrar por data/tipo.

---

## Funcionalidades
- Adicionar transações (despesa ou renda) com título, valor e data.
- Listar transações e mostrar saldo total (renda − despesa).
- Editar e remover transações.
- Filtrar por período ou por tipo (renda / despesa).
- Persistência local usando localStorage (sem backend).
- Layout responsivo (desktop e mobile).

> Observação: ajuste as funcionalidades acima conforme a implementação real do seu projeto — são as funcionalidades mais comuns para este tipo de app.

---

## Tecnologias
- HTML
- CSS
- JavaScript (Vanilla)

---

## Estrutura sugerida do repositório
- index.html — página principal
- /css — arquivos de estilos (ex.: styles.css)
- /js — scripts JavaScript (ex.: app.js)
- /assets — imagens e ícones
- README.md — documentação (este arquivo)

---

## Como executar (local)
1. Clone o repositório:
   git clone https://github.com/Jana-07-lourenco/Controle-de-Fluxo---Lucas.git
2. Abra o arquivo `index.html` no navegador:
   - Duplo clique no `index.html` ou
   - Sirva com um servidor local para evitar problemas com módulos/requests:
     - Python 3: `python -m http.server 8000` e abra `http://localhost:8000`
     - VS Code: usar extensão Live Server

---

## Uso rápido
1. Preencha o formulário de nova transação com título, valor e data.
2. Escolha se é Renda ou Despesa.
3. Clique em "Adicionar" — a transação aparece na lista e o saldo é atualizado.
4. Use os controles de filtro para ver um intervalo de datas específico ou apenas um tipo de transação.
5. Para editar ou remover uma transação, use os botões correspondentes ao lado da transação (se implementado).

---

## Personalização
- Troque as cores e tipografia em `css/styles.css`.
- Para persistência remota, adicione um backend (Node/Express, Firebase, etc.) e adapte as funções de leitura/gravação no `js/app.js`.
- Internacionalização: troque textos e formatos de data/valor conforme a localidade desejada.

---

## Testes e qualidade
- Como é uma aplicação frontend simples, recomenda-se testar manualmente:
  - Inserção de valores positivos/negativos e verificação de cálculo do saldo.
  - Persistência entre reloads (localStorage).
  - Responsividade em diferentes tamanhos de tela.
- Para projetos maiores, adicionar testes automatizados (Jest, Cypress).

---

## Contribuição
1. Fork do repositório
2. Crie uma branch feature: `git checkout -b feature/nome-da-feature`
3. Commit e push: `git commit -m "Descrição"` / `git push origin feature/nome-da-feature`
4. Abra um Pull Request descrevendo a mudança.

---

## Licença
Adicione uma licença (ex.: MIT) se quiser permitir uso/colaboração pública. Sem arquivo LICENSE, não há licença explícita.

---

## Contato
Criador: Lucas (ou insira seu nome/email)  
Repositório: https://github.com/Jana-07-lourenco/Controle-de-Fluxo---Lucas
