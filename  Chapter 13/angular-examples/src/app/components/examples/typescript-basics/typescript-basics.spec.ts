import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypescriptBasics } from './typescript-basics';

describe('TypescriptBasics', () => {
  let component: TypescriptBasics;
  let fixture: ComponentFixture<TypescriptBasics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypescriptBasics]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypescriptBasics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
