import {Component, inject, input, output, signal} from '@angular/core';
import {PageInfo} from '../../../../shared/materialize/paginator/m-paginator.component';
import {Product} from '../../../../container/app.component';
import {ProductService} from '../../services/product.service';
import {TableModule} from 'primeng/table';

@Component({
  selector: 'product-list',
  imports: [
    TableModule,
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent {
  $product = inject(ProductService)

  products = signal<Product[]>([]);
  total = signal(0)

  date = new Date()
  onAddEvent = output<Product>({alias: "onAdd"})

  columns = input<(keyof Product)[]>([])
  actions = input<('add' | 'delete')[]>(['add', 'delete'])

  start = signal<number>(0)
  end = signal<number>(0)

  ngOnInit() {

    this.$product.findAll()
      .then(({total, products}) => {
        this.products.set([...products])
        this.total.set(total)
      })
      .catch(err => console.log(err))
  }

  onAdd(product: Product) {
    this.onAddEvent.emit(product)

  }

  onRemove(product: Product) {

  }

  onChangePageAction($event: PageInfo) {
    this.$product.findAll($event.page, $event.pageSize).then(res => {
      this.products.set([...res.products])
      this.total.set(res.total)
    });
  }
}
