import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BrandHeaderComponent } from '../../shared/brand-header/brand-header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [BrandHeaderComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  constructor(private router: Router) {}

  goToScan(): void {
    this.router.navigate(['/scan']);
  }
}
