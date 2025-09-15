import { Notfound } from './features/components/notfound/notfound';
import { Register } from './core/components/pages/register/register';
import { Cart } from './features/components/cart/cart';
import { Categories } from './features/components/categories/categories';
import { ProductComponent } from './features/components/products/products';
import { Home } from './features/components/home/home';
import { Routes } from '@angular/router';
import { Login } from './core/components/pages/login/login';
import { authGuard } from './core/guards/auth/auth-guard';
import { Forgetpassword } from './core/components/pages/forgetpassword/forgetpassword';
import { Resetcode } from './core/components/pages/resetcode/resetcode';
import { Newpassword } from './core/components/pages/newpassword/newpassword';
import { Productdetails } from './features/components/productdetails/productdetails';
import { Wishlist } from './features/components/wishlist/wishlist/wishlist';
import { Brandcomponent } from './features/components/brand/brandcomponent';
import { Shippingaddress } from './features/components/shippingaddress/shippingaddress';
import { OrdersComponent } from './features/components/orders/orders';

//gaurd: (func:boolean) route

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home' },
  { path: 'wishlist', component: Wishlist, title: 'Wishlist' },
  { path: 'categories', component: Categories, title: 'Categories' },
  {
    path: 'allorders',
    component: OrdersComponent,
    title: 'All Orders',
  },
  {
    path: 'shippingAddress',
    component: Shippingaddress,
    title: 'Shipping Address',
  },
  { path: 'brands', component: Brandcomponent, title: 'Brands' },
  { path: 'products', component: ProductComponent, title: 'Product' },
  {
    path: 'productdetails/:id',
    component: Productdetails,
    title: 'Products Details',
  },
  { path: 'cart', component: Cart, canActivate: [authGuard], title: 'Cart' },
  { path: 'login', component: Login, title: 'Login' },
  { path: 'register', component: Register, title: 'Register' },
  {
    path: 'forgetpassword',
    component: Forgetpassword,
    title: 'Forgetpassword',
  },
  { path: 'resetcode', component: Resetcode, title: 'Resetcode' },
  { path: 'newpassword', component: Newpassword, title: 'Newpassword' },
  { path: '**', component: Notfound, title: 'Not found' },
];
