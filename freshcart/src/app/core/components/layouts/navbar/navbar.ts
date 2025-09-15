import { Component, OnInit, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FlowbiteService } from '../../../services/flowbite/flowbite';
import { initFlowbite } from 'flowbite';
import { Auth } from '../../../services/auth/auth';
import { Cartservices } from '../../../../features/services/cart/cartservices';

@Component({
  selector: 'app-navbar',
  // if this is a standalone component, keep imports:
  // (remove imports if you're declaring it in an NgModule)
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  // standalone: true, // <- add this if you're using standalone components
})
export class Navbar implements OnInit {
  isLogin = false;
  cartNumber = 0;

  // 👇 state for the mobile menu
  mobileOpen = false;

  constructor(
    private flowbiteService: FlowbiteService,
    public _Auth: Auth,
    private _Router: Router,
    public _Cartservices: Cartservices
  ) {}

  ngOnInit(): void {
    // login state
    this._Auth.userdata.subscribe({
      next: (user) => {
        this.isLogin = !!user;
        if (this.isLogin) {
          this.getCartNumber();
        } else {
          this.cartNumber = 0;
          this.mobileOpen = false;
        }
      },
    });

    // keep if you still use flowbite styles/components
    this.flowbiteService.loadFlowbite(() => initFlowbite());
  }

  // fetch the cart badge count
  private getCartNumber(): void {
    this._Cartservices.getUserCart().subscribe({
      next: (res: any) => (this.cartNumber = res?.numOfCartItems ?? 0),
      error: () => (this.cartNumber = 0),
    });
  }

  // toggle/close helpers for template bindings
  toggleMobile(): void {
    this.mobileOpen = !this.mobileOpen;
  }
  closeMobile(): void {
    this.mobileOpen = false;
  }

  // close the menu automatically when viewport becomes md+ (>=768px)
  @HostListener('window:resize', ['$event'])
  onResize(e: UIEvent): void {
    const w = (e.target as Window).innerWidth;
    if (w >= 768 && this.mobileOpen) this.mobileOpen = false;
  }
}
