import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../../../features/interfaces/product';

@Pipe({
  name: 'onsearch',
})
export class OnsearchPipe implements PipeTransform {
  transform(productList: Product[], searchword: string): Product[] {
    return productList.filter((product) =>
      product.title.toLowerCase().includes(searchword.toLowerCase())
    );
  }
}
