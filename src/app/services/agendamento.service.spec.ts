import { TestBed } from '@angular/core/testing';
import { AgendamentoService } from './agendamento.service';

describe('AgendamentoService', () => {
  let service: AgendamentoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AgendamentoService);import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { AgendamentoService } from './agendamento.service';

describe('AgendamentoService', () => {
  let service: AgendamentoService;

  beforeEach(() => {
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

  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
