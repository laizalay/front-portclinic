import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProfissionalLista } from './profissional-lista';

describe('ProfissionalLista', () => {
  let component: ProfissionalLista;
  let fixture: ComponentFixture<ProfissionalLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfissionalLista],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfissionalLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve mostrar um cartão para cada profissional', async () => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    fixture.detectChanges();
    await fixture.whenStable();
    const cartoes = (fixture.nativeElement as HTMLElement).querySelectorAll('.professional-card');
    expect(cartoes.length).toBe(5);
  });
});
