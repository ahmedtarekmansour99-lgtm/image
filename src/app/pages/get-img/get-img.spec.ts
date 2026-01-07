import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetImg } from './get-img';

describe('GetImg', () => {
  let component: GetImg;
  let fixture: ComponentFixture<GetImg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetImg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetImg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
