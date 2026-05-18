// Exercício 1

// let numero1 = Number(prompt("Digite o primeiro número:"));
// let operador = prompt("Digite o operador: +, -, * ou /");
// let numero2 = Number(prompt("Digite o segundo número:"));

// if (operador === "+"){
//     console.log("O resultado da soma é: ", numero1 + numero2);
// } else if (operador === "-"){
//     console.log("O resultado da subtração é: ", numero1 - numero2);
// } else if (operador === "/"){
//     console.log("O resultado da divisão é: ", numero1 / numero2);
// } else if (operador === "*"){
//     console.log("O resultado da multiplicação é: ", numero1 * numero2);
// }

// Exercício 2

// let usuarioCorreto = "admin";
// let senhaCorreta = "1234";

// let novo_usuario = prompt("Digite o usuário: ");
// let nova_senha = prompt("Digite a senha: ");

// let contador = 0;

// while (contador < 3) {
// if (novo_usuario !== usuarioCorreto){
//     console.log("Usuário incorreto!");
// } else if (nova_senha !== senhaCorreta){
//     console.log("Senha incorreta!");
// } else if (novo_usuario === usuarioCorreto || nova_senha === senhaCorreta){
//     console.log("Acesso liberado!");
// }
// contador++;
// }

// Exercício 3

// let nota1 = Number(prompt("Digite a primeira nota:"));
// let nota2 = Number(prompt("Digite a segunda nota:"));
// let nota3 = Number(prompt("Digite a terceira nota:"));

// let resultado = (nota1 + nota2 + nota3) / 3;

// console.log("Média: " + resultado);

// if (resultado >= 7){
//     console.log("Aprovado!");
// } else if (resultado >= 5 && resultado < 7){
//     console.log("Recuperação!");
// } else {
//     console.log("Reprovado!");
// }

// Exercício 4

// let compras = [];

// let produtos = {
//     "produto1": prompt("Digite o primeiro produto:"),
//     "produto2": prompt("Digite o segundo produto: "),
//     "produto3": prompt("Digite o terceiro produto: "),
//     "produto4": prompt("Digite o quarto produto: "),
//     "produto5": prompt("Digite o quinto produto: ")
// }

// compras.push(produtos)

// console.log("Lista de compras:");

// for (let i = 1; i <= 5; i++) {
//     console.log(i + " - " + compras[0]["produto" + i]);
// }

// Exercício 5

// function CalcularDesconto(preco, desconto){
//     let valorDesconto = preco * desconto / 100;
//     let precoFinal = preco - valorDesconto;
//     return precoFinal;
// };

// let preco = Number(prompt("Digite o preço: "));
// let desconto = Number(prompt("Digite a porcentagem de desconto: "));

// let resultado = CalcularDesconto(preco, desconto);

// console.log("Total com desconto: ", resultado)

// Lista exercícios do dia a dia (Gerada com chatgpt)

// Exercício 1

// let nome = prompt("Digite o nome: ");
// let idade = Number(prompt("Digite a idade: "));
// let telefone = prompt("Digite o telefone: ");
// let cidade = prompt("Digite a cidade: ");

// let cliente = {
//     "nome": nome,
//     "idade": idade,
//     "telefone": telefone,
//     "cidade": cidade
// };

// console.log(cliente);

// Exercício 3

// let carrinho = [
//     {
//         "produto": "Placa de vídeo",
//         "preco": 2500,
//         "quantidade": 1
//     },
//     {
//         "produto": "Iphone 13",
//         "preco": 4000,
//         "quantidade": 1
//     },
//     {
//         "produto": "Headset gamer",
//         "preco": 120,
//         "quantidade": 2
//     }
// ]

// let total = 0;

// for (let i = 0; i < carrinho.length; i++) {
//     total += carrinho[i].preco * carrinho[i].quantidade;
// }

// console.log("Total da compra: R$ " + total);

// Exercício 4

// let clientes = [
//     { nome: "João", cidade: "Campo Grande" },
//     { nome: "Maria", cidade: "Dourados" },
//     { nome: "Carlos", cidade: "Três Lagoas" }
// ];

// let nome = prompt("Digite o nome do cliente: ");

// for ( let cliente of clientes){
//     if (cliente.nome === nome){
//         console.log("Cliente encontrado: " + cliente.nome + " | " + cliente.cidade );
//     }
// }

// Exercício 5

// let estoque = [
//     { nome: "Ar Condicionado", quantidade: 5 },
//     { nome: "Compressor", quantidade: 0 },
//     { nome: "Filtro Secador", quantidade: 12 }
// ];

// for (let i of estoque){
//     if (i.quantidade > 0){
//         console.log(i.nome + " - " + i.quantidade + " unidades");
//     }
// }

// Exercício 6

// let nome_cliente = prompt("Digite o nome do cliente: ");
// let valor_compra = Number(prompt("Digite o valor estimado da compra: "));
// let urgencia = prompt("Digite a urgência do cliente (alta, media ou baixa): ");

// if (valor_compra >= 5000 && urgencia === "alta"){
//     console.log("Nome: " + nome_cliente + " | " + "Classificação: Lead quente");
// } else if (valor_compra >= 2000 && urgencia === "media"){
//     console.log("Nome: " + nome_cliente + " | " + "Classificação: Lead morno");
// } else {
//     console.log("Nome: " + nome_cliente + " | " + "Classificação: Lead frio");
// }

// Exercício 7

// let pedido = {
//     cliente: "João",
//     produto: "Compressor",
//     status: "pendente"
// };

// let opcao = prompt("Digite o novo status (separado, enviado, entregue, cancelado): ");

// pedido.status = opcao;

// console.log("Status atualizado!");
// console.log(pedido);

// Exercício 8

// let vendas = [
//     { vendedor: "João", valor: 1500 },
//     { vendedor: "Maria", valor: 2300 },
//     { vendedor: "João", valor: 3200 },
//     { vendedor: "Carlos", valor: 900 }
// ];

// Exercícios Dia dia com JS:
// Ex1:

// let preco = Number(prompt("Digite o preço do produto: "));
// let desconto = Number(prompt("Digite o percentual de desconto: "));

// let precoDescontado = (preco * desconto) / 100;
// let precoFinal = preco - precoDescontado;

// console.log("O preço final: R$", + precoFinal + " e o percentual de desconto foi de: ", + desconto + "%")

// Ex2:

// let cliente = {
//   nome: "João",
//   ativo: true
// };

// if (cliente.ativo){
//     console.log("Cliente ativo!")
// } else{
//     console.log("Cliente inativo!")
// }

// Ex3:

// let produtos = [
//   { nome: "Ar condicionado", estoque: 5 },
//   { nome: "Compressor", estoque: 0 },
//   { nome: "Fluido R134", estoque: 12 }
// ];

// for (let i of produtos){
//     if (i.estoque > 0){
//         console.log(i.nome + " - " + i.estoque + " unidades");
//     }
// }

// Ex4:

// let clientes = [
//   { nome: "João", cidade: "Campo Grande" },
//   { nome: "Maria", cidade: "Dourados" },
//   { nome: "Carlos", cidade: "Três Lagoas" }
// ];

// let buscarNome = prompt("Digite o nome do cliente que deseja buscar: ");

// for (let i of clientes){
//     if (i.nome === buscarNome){
//         console.log("Nome: " + i.nome + " Cidade: " + i.cidade);
//     } else {
//         console.log("Cliente não encontrado!");
//     }
// }

// Ex5:

// let totalVendido = Number(prompt("Digite o total vendido: "))
// const percentualComissao = 1

// let comissaoTotal = (totalVendido * percentualComissao) / 100

// console.log("Comissão total: R$" + comissaoTotal)

// Ex6:

