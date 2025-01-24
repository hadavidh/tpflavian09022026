import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {UnSubscribe} from '../../../../utils/unsubscribe.decorator';

@Component({
  selector: 'product-edit',
  imports: [],
  templateUrl: './product-edit.component.html',
  styleUrl: './product-edit.component.scss'
})
@UnSubscribe()
export class ProductEditComponent {
  private $activatedRoute = inject(ActivatedRoute)

  // id = toSignal(this.$activatedRoute.paramMap
  //   .pipe(
  //     map(params => params.get("id")!),
  //     map(id => parseInt(id))
  //   ))

  // constructor() {
  //   effect(() => {
  //     const id = this.id()
  //     console.log(id)
  //   });
  // }


  ngOnInit() {
  }

  ngOnDestroy() {
  }
}
