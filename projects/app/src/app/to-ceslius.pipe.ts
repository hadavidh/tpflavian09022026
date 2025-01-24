import {inject, Pipe, PipeTransform} from '@angular/core';
import {CurrencyPipe} from '@angular/common';

@Pipe({
  name: 'toCeslius'
})
export class ToCesliusPipe implements PipeTransform {
  private $number = inject(CurrencyPipe)

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
