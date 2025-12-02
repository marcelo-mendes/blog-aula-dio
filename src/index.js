/* // console.log("hellow world")

// Configuração usando apenas o módulo http

// Define e importa o meu módulo http
const http = require("http")

// Define meu próprio hostname, ou seja, quem está hospedando esse serviço
const hostname = "localhost"

const port = "3333"

// => ArrowFunction = Função de seta

const server = http.createServer( (req, res) => {
    res.setHeader("Content-type", "text/plain" )
    res.end("hellow world")
} )

server.listen(port, hostname, () => {
    console.log("SERVIDOR RODANDO")
}) */


// Configuração usando apenas a biblioteca do express

// import express from 'express'                 Essa era a forma antiga de importar uma biblioteca no node
const express = require("express")
const path = require("path")

const app = express()
const router = express.Router()

router.get("/", (req, res)=>{
    res.sendFile(path.join(__dirname + "/pages/home.html"))
})

router.get("/contato", (req, res)=>{
    res.sendFile(path.join(__dirname + "/pages/contato.html"))
})

app.use(router)

// Faz a minha aplicação ouvir as requisições
app.listen(3333, ()=>{
    console.log("servidor rodando")
})



/* const express = require("express")
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
}) */