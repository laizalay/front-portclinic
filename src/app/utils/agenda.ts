import { Agendamento } from '../models/agendamento';

// Funções de apoio para datas e horários da agenda.
// Ficam fora dos componentes porque várias telas usam as mesmas regras.

// Horários em que a clínica atende (iguais para todos os profissionais)
export const HORARIOS_ATENDIMENTO = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

// Transforma um Date em texto "AAAA-MM-DD" usando a data LOCAL do computador
export function paraTextoData(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

// Transforma "AAAA-MM-DD" em Date (meia-noite, horário local)
export function paraDate(texto: string): Date {
  const [ano, mes, dia] = texto.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

// Data de hoje no formato "AAAA-MM-DD"
export function hoje(): string {
  return paraTextoData(new Date());
}

// Soma (ou subtrai, com número negativo) dias a uma data "AAAA-MM-DD"
export function somarDias(data: string, dias: number): string {
  const resultado = paraDate(data);
  resultado.setDate(resultado.getDate() + dias);
  return paraTextoData(resultado);
}

// Próximos dias úteis (segunda a sexta), começando pela data informada
export function proximosDiasUteis(quantidade: number, aPartirDe: string = hoje()): string[] {
  const dias: string[] = [];
  let atual = aPartirDe;
  while (dias.length < quantidade) {
    const diaDaSemana = paraDate(atual).getDay(); // 0 = domingo, 6 = sábado
    if (diaDaSemana !== 0 && diaDaSemana !== 6) {
      dias.push(atual);
    }
    atual = somarDias(atual, 1);
  }
  return dias;
}

// Horários livres de um profissional num dia:
// todos os horários de atendimento, menos os que já têm agendamento (não cancelado)
// e, se o dia for hoje, menos os horários que já passaram.
export function horariosLivres(
  agendamentos: Agendamento[],
  profissionalId: number,
  data: string,
  agora: Date = new Date(),
): string[] {
  const ocupados = agendamentos
    .filter(
      (a) => a.profissional.id === profissionalId && a.data === data && a.status !== 'CANCELADO',
    )
    .map((a) => a.hora.slice(0, 5)); // slice garante "HH:mm" mesmo se vier "HH:mm:ss"

  const ehHoje = data === paraTextoData(agora);
  const horaAgora = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;

  return HORARIOS_ATENDIMENTO.filter(
    (hora) => !ocupados.includes(hora) && (!ehHoje || hora > horaAgora),
  );
}
