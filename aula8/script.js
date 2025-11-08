// let clientes = ["Gabriel", "Joao", "Pablo", "Ricardo", "Anna", "Ana"]

// maisde4letras = clientes.filter((cliente)=>{
//     return cliente.length >= 4
// })

// ComecaEmA = clientes.filter((cliente)=>{
//     return cliente[0] == "A"
// })

// TerminaEmA = clientes.filter((cliente)=>{
//     return cliente[cliente.length - 1] == "a"
// })

// console.log(maisde4letras)
// console.log(ComecaEmA)
// console.log(TerminaEmA)
// clienteObjeto.profissao = "Desenvolvedor"

// let clienteObjeto = {
//     nome:"Gabriel",
//     idade:20,
//     salario:20000
// }
// let chaves = Object.keys(clienteObjeto)
// let valores = Object.values(clienteObjeto)

// console.log(chaves)
// console.log(valores)

const prompt = require('prompt-sync')();

let clientes = []


for (let i = 0; i < 3; i++){
    cliente = {}
    cliente.nome = prompt("Nome:")
    cliente.telefone = prompt("Telefone:")
    cliente.email = prompt("Email:")
    cliente.profissao = prompt("Profissão:")
    clientes.push(cliente)
}




console.log(clientes)