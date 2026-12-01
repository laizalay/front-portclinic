import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { PacienteService } from './paciente.service';
import { environment } from '../../environments/environments';

describe('PacienteService', () => {
  let service: PacienteService;

  beforeEach(() => {
    // Estes testes usam os dados de teste, mesmo quando o sistema estiver ligado ao back
    environment.usarDadosDeTeste = true;
    TestBed.configureTestingModule({});
    service = TestBed.inject(PacienteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('deve listar os 5 pacientes de teste', async () => {
    const lista = await firstValueFrom(service.listar());
    expect(lista.length).toBe(5);
  });

  it('deve cadastrar um paciente e gerar um id', async () => {
    const novo = await firstValueFrom(
      service.cadastrar({
        nome: 'Paciente Teste',
        cpf: '11122233344',
        dataNascimento: '2000-01-01',
        telefone: '(81) 90000-0000',
        email: 'teste@exemplo.com',
        endereco: 'Rua Teste, 1, Recife, PE',
      }),
    );
    expect(novo.id).toBe(6);
  });
});

