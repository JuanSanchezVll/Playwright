// Gera o db.json com agendamentos a partir da data de hoje.
// Rode com: npm run seed
import { writeFileSync } from "node:fs";

function dataComDias(dias) {
  const data = new Date();
  data.setDate(data.getDate() + dias);
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

const servicos = [
  { id: 1, nome: "Corte feminino", duracao: 60, preco: 90 },
  { id: 2, nome: "Corte masculino", duracao: 30, preco: 45 },
  { id: 3, nome: "Escova", duracao: 45, preco: 60 },
  { id: 4, nome: "Manicure", duracao: 40, preco: 35 },
  { id: 5, nome: "Coloração", duracao: 120, preco: 180 },
  { id: 6, nome: "Barba", duracao: 30, preco: 40 },
];

const agendaPorDia = {
  "-1": [
    ["Marina Alves", 1, "09:00", "concluido"],
    ["João Pedro", 6, "11:30", "concluido"],
    ["Luíza Ramos", 4, "15:00", "cancelado"],
  ],
  0: [
    ["Ana Souza", 1, "09:00", "agendado"],
    ["Carlos Lima", 2, "10:00", "agendado"],
    ["Fernanda Dias", 5, "13:30", "agendado"],
    ["Rafael Costa", 6, "16:00", "agendado"],
  ],
  1: [
    ["Beatriz Melo", 3, "10:30", "agendado"],
    ["Diego Martins", 2, "14:00", "agendado"],
  ],
  2: [
    ["Patrícia Gomes", 5, "09:30", "agendado"],
    ["Thiago Rocha", 2, "11:00", "agendado"],
    ["Camila Nunes", 4, "17:00", "agendado"],
  ],
  3: [["Gustavo Reis", 6, "12:00", "agendado"]],
};

let proximoId = 1;
const agendamentos = Object.entries(agendaPorDia).flatMap(([dias, itens]) =>
  itens.map(([cliente, servicoId, hora, status]) => ({
    id: proximoId++,
    cliente,
    servicoId,
    data: dataComDias(Number(dias)),
    hora,
    status,
  }))
);

const produtos = [
  { id: 1, nome: "Shampoo hidratante 300ml", categoria: "Cabelo", preco: 42.9, quantidade: 12 },
  { id: 2, nome: "Condicionador reparador 300ml", categoria: "Cabelo", preco: 45.9, quantidade: 8 },
  { id: 3, nome: "Pomada modeladora", categoria: "Barba", preco: 34.5, quantidade: 3 },
  { id: 4, nome: "Óleo para barba", categoria: "Barba", preco: 39.0, quantidade: 6 },
  { id: 5, nome: "Esmalte vermelho clássico", categoria: "Unhas", preco: 9.9, quantidade: 25 },
  { id: 6, nome: "Base fortalecedora", categoria: "Unhas", preco: 14.9, quantidade: 2 },
  { id: 7, nome: "Máscara capilar 250g", categoria: "Cabelo", preco: 58.0, quantidade: 5 },
];

writeFileSync(
  new URL("../db.json", import.meta.url),
  JSON.stringify({ servicos, agendamentos, produtos }, null, 2)
);

console.log(`db.json gerado com agendamentos a partir de ${dataComDias(0)}`);
