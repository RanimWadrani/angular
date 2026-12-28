import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormOrganizers } from './form-organizers';

describe('FormOrganizers', () => {
  let component: FormOrganizers;
  let fixture: ComponentFixture<FormOrganizers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormOrganizers],
    }).compileComponents();

    fixture = TestBed.createComponent(FormOrganizers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
