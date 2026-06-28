import { Component } from '@angular/core';

@Component({
  selector: 'app-brand-header',
  standalone: true,
  template: `
    <header class="brand-header">
      <div class="brand-header__logo">
        <span class="visa">Visa</span>
        <em class="on"> on </em>
        <span class="arrival">Arrival</span>
      </div>
    </header>
  `,
  styles: [
    `
      .brand-header {
        background: #ffffff;
        padding: 14px 0 12px;
        text-align: center;
        border-bottom: 1px solid #ebebeb;
      }
      .brand-header__logo {
        font-size: 20px;
        letter-spacing: 0.4px;
      }
      .visa {
        color: #efa320;
        font-weight: 700;
      }
      .on {
        color: #efa320;
        font-style: italic;
        font-weight: 400;
        margin: 0 3px;
      }
      .arrival {
        color: #2e3192;
        font-weight: 700;
      }
    `,
  ],
})
export class BrandHeaderComponent {}
