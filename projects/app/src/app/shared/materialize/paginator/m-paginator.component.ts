import {Component, computed, effect, input, output, signal} from '@angular/core';
import {NgClass} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MSelectDirective} from '../../directives/m-select.directive';

export interface PageInfo {
  page: number,
  start: number,
  end: number,
  pageSize: number
}

@Component({
  selector: 'paginator',
  imports: [
    NgClass,
    FormsModule,
    MSelectDirective
  ],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss'
})
export class PaginatorComponent {
  onChangeEvent = output<PageInfo>({alias: "onChange"})
  collectionLength = input.required<number>()
  pageSizes = input<number[]>([5, 10, 20, 100])

  pageSize = signal<number>(this.pageSizes()[0])
  currentPage = signal<number>(1)

  pages = computed(() => {
    const length = this.collectionLength()
    const size = this.pageSize()

    const nb = Math.ceil(length / size)
    const pages = [] as number[]

    for (let i = 1; i <= nb; i++) {
      pages.push(i)
    }

    return pages
  })

  pageEffect = effect(() => this.onPageEffect())

  onPageSelect(page: number) {
    this.currentPage.set(page)
  }

  onNextPage() {
    this.currentPage.update(old => old + 1)
  }

  onPreviousPage() {
    this.currentPage.update(old => old - 1)
  }

  onPageSizeChange($event: any) {
    const {target} = $event

    this.pageSize.update(() => parseInt(target.value))
  }

  private onPageEffect() {
    const page = this.currentPage()
    const size = this.pageSize()

    const start = (page - 1) * size
    const end = start + size

    this.onChangeEvent.emit({page, start, end, pageSize: size})
  }

}
