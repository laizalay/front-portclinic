import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { AgendamentoService } from './agendamento.service';
import { environment } from '../../environments/environments';

describe('AgendamentoService', () => {
  let service: AgendamentoService;

  beforeEach(() => {
    // Estes testes usam os dados de teste, mesmo quando o sistema estiver ligado ao back
    environment.usarDadosDeTeste = true;
    TestBed.configureTestingModule({});
    service = TestBed.inject(AgendamentoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('deve cancelar um agendamento', async () => {
    const [primeiro] = await firstValueFrom(service.listar());
    const cancelado = await firstValueFrom(service.cancelar(primeiro));
    expect(cancelado.status).toBe('CANCELADO');
  });

  it('não deve aceitar dois agendamentos no mesmo horário do mesmo profissional', async () => {
    const [primeiro] = await firstValueFrom(service.listar());
    const repetido = { ...primeiro, id: undefined }; // mesmo profissional, dia e hora
    await expect(firstValueFrom(service.cadastrar(repetido))).rejects.toThrow('ocupado');
  });
});