import { Agendamento } from '../models/agendamento';
import { horariosLivres, proximosDiasUteis } from './agenda';

describe('Funções da agenda', () => {
  it('proximosDiasUteis deve pular sábado e domingo', () => {
    // 2026-11-20 é uma sexta-feira
    expect(proximosDiasUteis(3, '2026-11-20')).toEqual(['2026-11-20', '2026-11-23', '2026-11-24']);
  });

  it('horariosLivres deve tirar os horários já agendados', () => {
    const agendamentos = [
      { profissional: { id: 1 }, data: '2026-12-01', hora: '08:00', status: 'AGENDADO' },
      { profissional: { id: 1 }, data: '2026-12-01', hora: '09:00', status: 'CANCELADO' },
    ] as Agendamento[];
    const livres = horariosLivres(agendamentos, 1, '2026-12-01', new Date(2026, 10, 1));
    expect(livres).not.toContain('08:00'); // ocupado
    expect(livres).toContain('09:00'); // cancelado libera o horário
  });
});
