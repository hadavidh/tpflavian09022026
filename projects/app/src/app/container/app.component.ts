import {Component, computed, signal} from '@angular/core';


export interface Product {
  id: number,
  name: string,
  description: string,
  price: number,
  active: boolean,
  isSale: boolean
  qtt: number
}

export interface CartItem {
  name: string,
  qtt: number,
  subTotal: number
}

export interface Cart {
  items: CartItem[],
  total: number
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  cart = signal<CartItem[]>([])

  cartTotal = computed(() => {
    const cart = this.cart()

    return cart.reduce((pv, cv) => pv + cv.subTotal, 0)
  })

  products = signal<Product[]>([
    {
      id: 1,
      name: 'Laptop',
      description: 'A high-performance laptop for gaming and work',
      price: 1200,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Latest model with excellent camera and performance',
      price: 800,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 3,
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse',
      price: 30,
      active: true,
      isSale: false,
      qtt: 5
    },
    {
      id: 4,
      name: 'Keyboard',
      description: 'Mechanical keyboard with customizable keys',
      price: 100,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 5,
      name: 'Monitor',
      description: '27-inch 4K ultra-high-definition monitor',
      price: 500,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 6,
      name: 'Headphones',
      description: 'Noise-cancelling over-ear headphones',
      price: 150,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 7,
      name: 'Camera',
      description: 'DSLR camera with 4K video recording',
      price: 700,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 8,
      name: 'Smartwatch',
      description: 'Fitness tracking smartwatch with heart rate monitor',
      price: 200,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 9,
      name: 'Tablet',
      description: '10-inch tablet with stylus support',
      price: 350,
      active: true,
      isSale: false,
      qtt: 5
    },
    {
      id: 10,
      name: 'Bluetooth Speaker',
      description: 'Portable Bluetooth speaker with deep bass',
      price: 60,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 11,
      name: 'Gaming Chair',
      description: 'Ergonomic gaming chair with lumbar support',
      price: 250,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 12,
      name: 'External Hard Drive',
      description: '1TB external hard drive for storage',
      price: 80,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 13,
      name: 'Smart TV',
      description: '55-inch smart TV with 4K HDR support',
      price: 600,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 14,
      name: 'Router',
      description: 'Wi-Fi 6 router with high-speed internet',
      price: 120,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 15,
      name: 'Game Console',
      description: 'Next-gen game console with exclusive games',
      price: 500,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 16,
      name: 'Action Camera',
      description: 'Compact action camera with 4K resolution',
      price: 180,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 17,
      name: 'VR Headset',
      description: 'Virtual reality headset with immersive experience',
      price: 300,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 18,
      name: 'Electric Toothbrush',
      description: 'Smart electric toothbrush with timer',
      price: 80,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 19,
      name: 'Smart Lightbulb',
      description: 'LED smart lightbulb with adjustable color temperature',
      price: 20,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 20,
      name: 'Portable Charger',
      description: '10000mAh portable charger for on-the-go charging',
      price: 40,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 21,
      name: 'Electric Kettle',
      description: 'Quick-boil electric kettle with temperature control',
      price: 50,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 22,
      name: 'Coffee Maker',
      description: 'Single-serve coffee maker with built-in grinder',
      price: 120,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 23,
      name: 'Blender',
      description: 'High-speed blender with multiple speed settings',
      price: 70,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 24,
      name: 'Toaster',
      description: 'Two-slice toaster with adjustable browning settings',
      price: 30,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 25,
      name: 'Air Fryer',
      description: 'Compact air fryer for healthier frying',
      price: 90,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 26,
      name: 'Cordless Vacuum Cleaner',
      description: 'Cordless vacuum cleaner with powerful suction',
      price: 150,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 27,
      name: 'Electric Fan',
      description: 'Quiet and efficient electric fan for home use',
      price: 40,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 28,
      name: 'Space Heater',
      description: 'Portable space heater with adjustable thermostat',
      price: 60,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 29,
      name: 'Smart Thermostat',
      description: 'Smart home thermostat with app control',
      price: 120,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 30,
      name: 'Air Purifier',
      description: 'Air purifier with HEPA filter for cleaner air',
      price: 200,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 31,
      name: 'Dehumidifier',
      description: 'Compact dehumidifier for small rooms',
      price: 70,
      active: true,
      isSale: false, qtt: 5
    },
    {
      id: 32,
      name: 'Electric Grill',
      description: 'Indoor electric grill with non-stick surface',
      price: 100,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 33,
      name: 'Luggage',
      description: 'Durable luggage set for travel',
      price: 150,
      active: true,
      isSale: false,
      qtt: 5
    },
    {
      id: 34,
      name: 'Yoga Mat',
      description: 'Non-slip yoga mat for exercise and meditation',
      price: 25,
      active: true,
      isSale: true, qtt: 5
    },
    {
      id: 35,
      name: 'Treadmill',
      description: 'Folding treadmill with adjustable speed and incline',
      price: 400,
      active: true,
      isSale: false, qtt: 5
    }
  ]);

  productLength = computed(() => this.products().length)

  onAdd(product: Product) {
    const cart = this.cart()

    const p = cart.find(it => it.name == product.name)
    if (p) {
      p.qtt++
      p.subTotal = p.qtt * product.price
      this.cart.set([...cart])
    } else {
      const newProduct = {name: product.name, qtt: 1, subTotal: product.price} as CartItem
      this.cart.set([...cart, newProduct])
    }

    product.qtt--;
  }

  onRemove(product: Product) {
    this.cart.update((old) => [...old, {name: "Blop", qtt: 1, subTotal: 42}])
    // const items = this.cart.items
    //
    // const index = items.findIndex(it => it.name == product.name)
    // if (index != -1) {
    //   const item = this.cart.items[index]
    //   item.qtt--
    //   item.subTotal -= product.price
    //   if (item.qtt <= 0) {
    //     this.cart.items.splice(index, 1)
    //   }
    // }
    //
    // const total = this.cart.items.reduce((pv, cv) => pv + cv.subTotal, 0)
    // this.cart = {items: [...this.cart.items], total}
  }
}

