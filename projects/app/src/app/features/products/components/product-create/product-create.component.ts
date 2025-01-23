import {Component} from '@angular/core';
import {fProductCreate} from '../../forms/product.form';
import {ReactiveFormsModule} from '@angular/forms';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'product-create',
  imports: [
    ReactiveFormsModule,
    JsonPipe
  ],
  templateUrl: './product-create.component.html',
  styleUrl: './product-create.component.scss'
})
export class ProductCreateComponent {
  form = fProductCreate()

  onSubmitAction() {
    const form = this.form

    if (form.valid) {
      console.log(form.value)
    } else {
      console.log("INVALID", form.value, form.errors)
    }
  }
}
