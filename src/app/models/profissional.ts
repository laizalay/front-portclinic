// O "molde" de um profissional de saúde.
export interface Profissional {
  id?: number;
  nome: string; // ex.: "Dra. Mariana Oliveira"
  especialidade: string; // uma das ESPECIALIDADES abaixo
  registro: string; // ex.: "CRM-PE 18234"
  telefone: string;
  email: string;
  ativo: boolean; // profissional inativo não aparece para novos agendamentos
}

// Lista fixa de especialidades, a mesma do protótipo
export const ESPECIALIDADES = [
  'Cardiologia',
  'Clínico Geral',
  'Dermatologia',
  'Ortopedia',
  'Pediatria',
];
