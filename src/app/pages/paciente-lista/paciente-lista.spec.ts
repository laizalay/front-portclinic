import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PacienteLista } from './paciente-lista';
import { environment } from '../../../environments/environments';

describe('PacienteLista', () => {
  let component: PacienteLista;
  let fixture: ComponentFixture<PacienteLista>;

  beforeEach(async () => {
    // Estes testes usam os dados de teste, mesmo quando o sistema estiver ligado ao back
    environment.usarDadosDeTeste = true;
    await TestBed.configureTestingModule({
      imports: [PacienteLista],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PacienteLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve mostrar os pacientes de teste na tabela', async () => {
    await new Promise((resolve) => setTimeout(resolve, 400)); // espera o atraso simulado
    fixture.detectChanges();
    await fixture.whenStable();
    const linhas = (fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr');
    expect(linhas.length).toBe(5);
  });
});
