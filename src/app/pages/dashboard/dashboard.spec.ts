import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Dashboard } from './dashboard';
import { environment } from '../../../environments/environments';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    // Estes testes usam os dados de teste, mesmo quando o sistema estiver ligado ao back
    environment.usarDadosDeTeste = true;
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve mostrar 4 cartões de números', () => {
    const cartoes = (fixture.nativeElement as HTMLElement).querySelectorAll('.stat-card');
    expect(cartoes.length).toBe(4);
  });
});
