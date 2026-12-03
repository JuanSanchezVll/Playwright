# Playwright

## Studio 💇

Sistema de um salão de beleza com duas áreas: **Agenda** (atendimentos do dia) e **Produtos** (cadastro e estoque).

---

## Como rodar

```bash
npm install
npm run dev
```

O `npm run dev` sobe a API (json-server em `http://localhost:3001`) e a aplicação React juntas. Abra o endereço que aparecer (normalmente `http://localhost:5173`).

> **A agenda de hoje está vazia?** Os agendamentos são gerados a partir de uma data. Pare o projeto (Ctrl + C), rode `npm run seed` e rode `npm run dev` de novo.

---

## Estrutura

```
src/
├── api/api.js         → instância do Axios
├── pages/             → telas (estado, efeitos e requisições)
├── components/        → partes da interface (recebem props)
├── utils/             → formatação de datas e moeda
└── styles/global.css  → cores e estilos base
```

Endpoints disponíveis na API: `/agendamentos`, `/servicos` e `/produtos`.
