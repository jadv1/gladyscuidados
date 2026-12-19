import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeneralRules } from './general-rules';

describe('GeneralRules', () => {
  let component: GeneralRules;
  let fixture: ComponentFixture<GeneralRules>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneralRules],
    }).compileComponents();

    fixture = TestBed.createComponent(GeneralRules);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
