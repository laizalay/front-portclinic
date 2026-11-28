import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PainelLateral } from './painel-lateral';

describe('PainelLateral', () => {
  let component: PainelLateral;
  let fixture: ComponentFixture<PainelLateral>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PainelLateral],
    }).compileComponents();

    fixture = TestBed.createComponent(PainelLateral);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
