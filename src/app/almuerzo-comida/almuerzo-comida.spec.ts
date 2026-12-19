import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlmuerzoComida } from './almuerzo-comida';

describe('AlmuerzoComida', () => {
  let component: AlmuerzoComida;
  let fixture: ComponentFixture<AlmuerzoComida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlmuerzoComida],
    }).compileComponents();

    fixture = TestBed.createComponent(AlmuerzoComida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
