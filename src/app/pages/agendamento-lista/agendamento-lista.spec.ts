import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AgendamentoLista } from './agendamento-lista';
import { environment } from '../../../environments/environments';

describe('AgendamentoLista', () => {
  let component: AgendamentoLista;
  let fixture: ComponentFixture<AgendamentoLista>;

  beforeEach(async () => {
    // Estes testes usam os dados de teste, mesmo quando o sistema estiver ligado ao back
    environment.usarDadosDeTeste = true;
    await TestBed.configureTestingModule({
      imports: [AgendamentoLista],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendamentoLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve mostrar os agendamentos de teste na tabela', async () => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    fixture.detectChanges();
    await fixture.whenStable();
    const linhas = (fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr');
    expect(linhas.length).toBe(5);
  });
});
