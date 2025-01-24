import {ComponentFixture, TestBed} from '@angular/core/testing';

import {MPaginatorComponent} from './m-paginator.component';

describe('PaginatorComponent', () => {
  let component: MPaginatorComponent;
  let fixture: ComponentFixture<MPaginatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MPaginatorComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(MPaginatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
