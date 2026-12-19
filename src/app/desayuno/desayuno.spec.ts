import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Desayuno } from './desayuno';

describe('Desayuno', () => {
  let component: Desayuno;
  let fixture: ComponentFixture<Desayuno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Desayuno],
    }).compileComponents();

    fixture = TestBed.createComponent(Desayuno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
