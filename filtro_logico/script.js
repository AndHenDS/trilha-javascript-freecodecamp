const pessoas = [
  { nome: "Ana", idade: 17, ativo: true, compras: 120 },
  { nome: "Bruno", idade: 22, ativo: false, compras: 80 },
  { nome: "Carla", idade: 30, ativo: true, compras: 300 },
  { nome: "Daniel", idade: 16, ativo: true, compras: 50 },
  { nome: "Eduardo", idade: 25, ativo: true, compras: 90 },
  { nome: "Fernanda", idade: 19, ativo: false, compras: 200 },
  { nome: "André", idade: 19, ativo: true, compras: 200 }
];

const resultado = pessoas
.filter(pessoa => pessoa.idade >= 18 && pessoa.ativo === true && pessoa.compras > 100)
.map(pessoa => pessoa.nome);

console.log(resultado)