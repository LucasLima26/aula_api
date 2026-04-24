const express = require('express')
const app = express()

app.use(express.json())

const usuariosRoutes = require('../mvc/routes/usuarios') //permite receber JSON no body das requisicoes POST.
const produtosRoutes = require('../mvc/routes/produtos')

app.get('/', (req, res) => {
  res.send('API funcionando com sucesso')
})

app.use('/usuarios', usuariosRoutes)
app.use('/produtos', produtosRoutes) //TODAS as rotas dentro do router já começam com /produtos
//'/produtos' É o prefixo da rota Tudo que começar com isso vai cair no produtosRoutes
app.get('/mensagem', (req, res) => {
  res.json({
    mensagem: 'Minha API esta respondendo corretamente'
  })
})

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})
