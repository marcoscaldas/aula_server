const http = require('http')

// const server = http.createServer((req, res) => {
//   res.write("Servidor rodando")
//   res.end()
// })

const server = http.createServer((req, res) => { 
  console.log(req.method)

  res.end("OK")
})

// const server = http.createServer((req, res) => {

//   if (req.url === "/") {
//     res.end("Home")
//   } 
//   else if (req.url === "/alunos") {
//     res.end("Lista de alunos")
//   } 
//   else {
//     res.statusCode = 404
//     res.end("Rota não encontrada")
//   }

// })

server.listen(3000, () => {
  console.log("Servidor em http://localhost:3000")
})

