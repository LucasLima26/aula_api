const express = require ('express')
const router = express.Router() // express.Router() → cria um “subconjunto de rotas”

router.get('/', (req, res) => {
const usuarios = [
    {id: 1, nome: 'ana'},
    {id: 2, nome: 'bruno'},
    {id: 3, nome: 'Carlos'}
    ]
 res.json(usuarios)
})

router.get('/:id', (req, res) => {
    const idRecebido = req.params.id // Aqui você está pegando o valor do id que veio na URL
    //req.params → guarda os parâmetros da rota
    //req.params.id → pega exatamente o :id

    res.json ({
        mensagem: 'Usuario encontrado com sucesso' ,
        id: idRecebido  
    })
} )

router.post ('/', (req, res) => {
    const usuario = req.body

    res.status(201).json ({
        mensagem: 'Usuarios recebbiso com sucesso ',
        dadosRecebidos: usuario
    })
})
module.exports = router