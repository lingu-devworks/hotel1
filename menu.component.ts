import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface MenuItem {
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  searchText = '';

  menuItems: MenuItem[] = [
    { name: 'Idly', price: 10, category: 'Breakfast', description: 'Soft steamed rice cakes served with chutney.', image: '/idly.webp' },
    { name: 'Dosa', price: 50, category: 'Breakfast', description: 'Crispy rice crepe with potato masala.', image: '/dosa.webp' },
    { name: 'Ven Pongal', price: 70, category: 'Breakfast', description: 'Savory rice and lentil porridge.', image: '/ven pongal.webp' },
    { name: 'Poori', price: 50, category: 'Breakfast', description: 'Fluffy fried bread with spicy curry.', image: '/poori.webp' },
    { name: 'Upma', price: 40, category: 'Breakfast', description: 'Semolina cooked with vegetables and spices.', image: '/upma.webp' },
    { name: 'Idiyappam', price: 80, category: 'Breakfast', description: 'String hopper rice noodles with curry.', image: '/idi.webp' },
    { name: 'Chicken Biriyani', price: 200, category: 'Lunch', description: 'Fragrant chicken biryani with masala rice.', image: '/cb.webp' },
    { name: 'Mutton Biriyani', price: 250, category: 'Lunch', description: 'Rich mutton biryani with aromatic spices.', image: '/mb.webp' },
    { name: 'Parotta', price: 30, category: 'Lunch', description: 'Layered flatbread served with curry.', image: '/p.webp' },
    { name: 'Meals', price: 150, category: 'Lunch', description: 'Home-style rice meal with vegetables and curry.', image: '/wr.webp' },
    { name: 'Fried Chicken Rice', price: 120, category: 'Lunch', description: 'Chicken fried rice with crisp vegetables.', image: '/cr.webp' },
    { name: 'Fish Roast', price: 100, category: 'Lunch', description: 'Spicy fish roast with coconut masala.', image: '/fish.webp' },
    { name: 'Fried Egg Rice', price: 100, category: 'Dinner', description: 'Spicy fried egg rice with fresh herbs.', image: '/er.webp' },
    { name: 'Chapati', price: 60, category: 'Dinner', description: 'Soft whole wheat chapati served warm.', image: '/cha.webp' },
    { name: 'Grill Chicken', price: 350, category: 'Dinner', description: 'Juicy grilled chicken with spices.', image: '/grill.webp' },
    { name: 'Butter Naan', price: 70, category: 'Dinner', description: 'Flaky butter naan bread.', image: '/naan.webp' },
    { name: 'Omelet', price: 25, category: 'Dinner', description: 'Classic omelet with seasoning.', image: '/omelette.webp' }
  ];

  cart: CartItem[] = [];

  get filteredItems(): MenuItem[] {
    const text = this.searchText.trim().toLowerCase();
    return this.menuItems.filter((item) => item.name.toLowerCase().includes(text) || item.category.toLowerCase().includes(text) || item.description.toLowerCase().includes(text));
  }

  get categories(): string[] {
    return Array.from(new Set(this.menuItems.map((item) => item.category)));
  }

  itemsByCategory(category: string): MenuItem[] {
    return this.filteredItems.filter((item) => item.category === category);
  }

  addItem(item: MenuItem) {
    const existing = this.cart.find((cartItem) => cartItem.name === item.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ ...item, quantity: 1 });
    }
  }

  removeItem(item: CartItem) {
    const existing = this.cart.find((cartItem) => cartItem.name === item.name);
    if (!existing) {
      return;
    }
    existing.quantity -= 1;
    if (existing.quantity === 0) {
      this.cart = this.cart.filter((cartItem) => cartItem.name !== item.name);
    }
  }

  get totalPrice(): number {
    return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  get totalItems(): number {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  clearCart() {
    this.cart = [];
  }

  scrollTo(event: Event, sectionId: string) {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  orderAll() {
    if (this.cart.length === 0) {
      alert('Cart is Empty');
      return;
    }

    alert(`Order Successfully Placed!\nTotal Amount = ₹${this.totalPrice}`);
    this.cart = [];
  }
}
