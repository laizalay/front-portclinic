import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PacientesForm } from './pacientes-form';

describe('PacientesForm', () => {
  let component: PacientesForm;
  let fixture: ComponentFixture<PacientesForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PacientesForm],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PacientesForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve mostrar o alerta ao salvar com os campos vazios', async () => {
    const tela = fixture.nativeElement as HTMLElement;
    tela.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(tela.querySelector('.form-alert')?.textContent).toContain('campos obrigatórios');
  });
});
