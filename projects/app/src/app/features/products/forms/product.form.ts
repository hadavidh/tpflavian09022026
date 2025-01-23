import {FormControl, FormGroup, Validators} from '@angular/forms';

export const fProductCreate = () => {
  return new FormGroup({
    name: new FormControl<string>('', {nonNullable: true, validators: [Validators.required]}),
    price: new FormControl<number>(0, {nonNullable: true, validators: [Validators.required, Validators.min(0.01)]}),
    address: new FormGroup({
      street: new FormControl('', {validators: [Validators.required]}),
      city: new FormControl('')
    })
  })
}
