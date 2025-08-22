import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products/products.service';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  ngOnInit(): void {
    this.getAllProductsData();
  }

productsList:Product[] = [];

 private readonly productsService = inject(ProductsService);
getAllProductsData(): void {
  this.productsService.getAllProducts().subscribe({
    next: (res) => {
      console.log(res.data);
      this.productsList = res.data;
    },
    error: (err) => {
      console.error(err);
    }
  });
}
}




