import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AgendamentoForm } from './agendamento-form';
import { environment } from '../../../environments/environments';

describe('AgendamentoForm', () => {
  let component: AgendamentoForm;
  let fixture: ComponentFixture<AgendamentoForm>;

  beforeEach(async () => {
    // Estes testes usam os dados de teste, mesmo quando o sistema estiver ligado ao back
    environment.usarDadosDeTeste = true;
    await TestBed.configureTestingModule({
      imports: [AgendamentoForm],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendamentoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve começar na etapa 1 com o botão Continuar desligado', async () => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    fixture.detectChanges();
    await fixture.whenStable();
    const tela = fixture.nativeElement as HTMLElement;
    expect(tela.querySelector('.wizard h2')?.textContent).toContain('Selecionar paciente');
    const continuar = Array.from(
      tela.querySelectorAll<HTMLButtonElement>('.wizard-actions button'),
    ).find((b) => b.textContent?.includes('Continuar'));
    expect(continuar?.disabled).toBe(true);
  });
});