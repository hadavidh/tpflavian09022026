import {Component, computed, effect, input, output, signal} from '@angular/core';
import {NgClass} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MSelectDirective} from '../../../directives/m-select.directive';

export interface PageInfo {
  page: number,
  start: number,
  end: number,
  pageSize: number
}

@Component({
  selector: 'm-paginator',
  imports: [
    NgClass,
    FormsModule,
    MSelectDirective
  ],
  templateUrl: './m-paginator.component.html',
  styleUrl: './m-paginator.component.scss'
})
export class MPaginatorComponent {
  onChangeEvent = output<PageInfo>({alias: "onChange"})
  collectionLength = input.required<number>()
  pageSizes = input<number[]>([5, 10, 20, 100])

  pageSize = signal<number>(this.pageSizes()[0])
  currentPage = signal<number>(1)

  private nbPages = computed(() => {
    const length = this.collectionLength()
    const size = this.pageSize()

    return Math.ceil(length / size)
  })
  pages = computed(() => {
    const nb = this.nbPages()
    const pages = [] as number[]

    for (let i = 1; i <= nb; i++) {
      pages.push(i)
    }

    return pages
  })

  canDoNext = computed(() => {
    const page = this.currentPage()
    return page + 1 <= this.nbPages()
  })
  canDoPrevious = computed(() => {
    const page = this.currentPage()
    return page > 1
  })

  pageEffect = effect(() => this.onPageEffect())

  onPageSelect(page: number) {
    this.currentPage.set(page)
  }

  onNextPage() {
    if (!this.canDoNext()) return
    this.currentPage.update(old => old + 1)
  }

  onPreviousPage() {
    if (!this.canDoPrevious()) return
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
