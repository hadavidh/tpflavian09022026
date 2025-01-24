import {Component, inject} from '@angular/core';
import {fProductCreate} from '../../forms/product.form';
import {ReactiveFormsModule} from '@angular/forms';
import {ProductService} from '../../services/product.service';
import {Product} from '../../../../container/app.component';

@Component({
  selector: 'product-create',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './product-create.component.html',
  styleUrl: './product-create.component.scss'
})
export class ProductCreateComponent {
  private $product = inject(ProductService)
  form = fProductCreate()

  onSubmitAction() {
    const form = this.form

    if (form.valid) {
      console.log(form.value)
      this.$product.addProduct({
        id: 1,
        name: "Product1",
        description: "Product1 desc",
        qtt: 5,
        price: 42,
        isSale: true,
        active: true
      } as Product)
    } else {
      console.log("INVALID", form.value, form.errors)
    }
  }
}
