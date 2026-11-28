import { Paciente } from './paciente';
import { Profissional } from './profissional';

// Os 3 estados possíveis de um agendamento.
// Em maiúsculas e sem acento, igual a um "enum" do Java.
export type StatusAgendamento = 'AGENDADO' | 'CONCLUIDO' | 'CANCELADO';

// Texto que aparece na tela para cada status
export const NOMES_STATUS: Record<StatusAgendamento, string> = {
  AGENDADO: 'Agendado',
  CONCLUIDO: 'Concluído',
  CANCELADO: 'Cancelado',
};

// O "molde" de um agendamento: liga UM paciente a UM profissional, numa data e hora.
export interface Agendamento {
  id?: number;
  paciente: Paciente;
  profissional: Profissional;
  data: string; // formato AAAA-MM-DD, ex.: "2026-11-24"
  hora: string; // formato HH:mm, ex.: "08:00"
  status: StatusAgendamento;
}
