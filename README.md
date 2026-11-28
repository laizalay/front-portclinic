# PortClinic (Front-end no Angular)

Sistema de gestão de atendimento de uma clínica, feito no Projeto Final da Residência Porto Digital / SENAC.
Permite cadastrar pacientes e profissionais de saúde e marcar agendamentos de consultas.

Este repositório é o **front-end**, feito em Angular. Ele conversa com uma API em Java com Spring Boot.

## Integrantes

- Arthur Andrey
- Gabriel Roberto
- Ibson Gomes
- Jean Phillip
- João Victor Santino
- Laiza Maria 

## Funcionalidades

- **Dashboard:** números da clínica, atalhos e próximos agendamentos
- **Pacientes:** lista com busca por nome ou CPF, detalhes, cadastro e edição
- **Profissionais:** cartões com busca e filtro por especialidade, detalhes com horários livres, cadastro e edição
- **Agendamentos:** lista com filtros (paciente, profissional e data), detalhes, cancelamento e assistente de novo agendamento em 4 etapas

## Tecnologias e versões

| Tecnologia | Versão |
|---|---|
| Angular | 22.2 |
| Angular CLI | 22.2 |
| TypeScript | 6.0 |
| RxJS | 7.8 |
| Vitest (testes) | 5.1 |
| Node.js | 22.22.3 ou mais nova (também 24.15+ ou 26+) |

## Pré-requisitos

- Node.js (versão LTS) e npm
- Angular CLI: `npm install -g @angular/cli`
- VS Code com a extensão Angular Language Service (recomendado)

## Como rodar

```bash
npm install     # só na primeira vez
npm start       # abre em http://localhost:4200
```

Testes: `npm test`

## Estrutura

```
src/
  environments/environments.ts  -> liga/desliga os dados de teste e guarda o endereço da API
  styles.css                    -> estilos do protótipo do Figma (valem para o sistema todo)
  app/
    app.html / app.ts           -> moldura: menu lateral, barra do topo e aviso de sucesso
    app.routes.ts               -> rotas (qual tela abre em cada endereço)
    models/                     -> formato dos dados (Paciente, Profissional, Agendamento)
    services/                   -> conversa com a API (ou usa os dados de teste)
    dados-de-teste.ts           -> dados de exemplo usados sem o back-end
    utils/agenda.ts             -> regras de datas e horários livres
    components/                 -> peças reutilizáveis (ícone, etiqueta de status, painel lateral)
    pipes/                      -> formatadores (CPF e iniciais do nome)
    pages/                      -> as telas
```

## Comunicação com o back-end

O front chama a API pelo `HttpClient` do Angular. A configuração fica em `src/environments/environments.ts`:

```ts
usarDadosDeTeste: true,                // mude para false quando a API estiver rodando
apiUrl: 'http://localhost:8080/api',
```

Endpoints usados:

| Recurso | Métodos | Endpoints |
|---|---|---|
| Pacientes | GET, GET por id, POST, PUT | `/api/pacientes`, `/api/pacientes/{id}` |
| Profissionais | GET, GET por id, POST, PUT | `/api/profissionais`, `/api/profissionais/{id}` |
| Agendamentos | GET, POST, PUT | `/api/agendamentos`, `/api/agendamentos/{id}`
O cancelamento de um agendamento é um `PUT /api/agendamentos/{id}` com `"status": "CANCELADO"`.

