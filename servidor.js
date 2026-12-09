const express = require("express")
const porta = 3000
const servidor = express()

servidor.use(express.json())
//para ler os dados

servidor.listen(porta, ()=>{
    console.log("Servidor rodando!")
})
//o servidor vai ver a porta, e vai dizer "Servidor rodando"

//Read - Selecioanr
    let array_perifericos = [
        {
            "descricao": "Monitor",
            "marca": "Dell",
            "preco": 489.99,
            "tamanho" : "27 polegadas"
        }
    ]
    //estamos criando esse array primeiro mas normalmente é feito pelo banco de dados
    //esse par de chaves no array é para criar um JSON dentro do ARRAY

    servidor.get("/ver_catalogo", (req,res)=>{
        res.json(array_perifericos)
    })
    //para devolver como json é res.json

//Create - Inserir
    servidor.post("/cadastrar_produto", (req,res)=>{
        const{descricao, marca, preco, tamanho} = req.body
        
        if(descricao == ""){
            return res.send("Preencha a descrição do Produto!")
        } else if (preco <= 399){
            return res.send("Preencha um preço!")
        } else if (marca == ""){
            return res.send("Preencha com uma marca!")
        } else if (tamanho == ""){
            return res.send("Preencha com um tamanho!")
        }

        const produto = {descricao, preco, tamanho, marca}
        //o par de chaves no const significa criar um JSON para armazenar a variavel produto

        array_perifericos.push(produto)
        //adicionar um novo elemento no final do array
        res.send("Produto Adicionado!") 
    })
//criando um post para cadastrar outro produto, criamos a variavel produto e pedimos para mostrar

//Delete - Deletar
servidor.delete("/deletar_produto", (req,res)=>{
    const deletar = req.body.apagar
    array_perifericos.splice(deletar,9)
    res.send("Produto Apagado!")
}) 
