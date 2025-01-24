import {Directive, ElementRef, inject} from '@angular/core';
import {M} from '@materializecss/materialize'

@Directive({
  selector: '[mSelect]'
})
export class MSelectDirective {
  private $el = inject(ElementRef<HTMLSelectElement>)

  ngAfterViewInit() {
    M.FormSelect.init(this.$el.nativeElement)
  }
}
