import {
  Component,
  ViewChild,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NgxScannerQrcodeModule, NgxScannerQrcodeComponent, ScannerQRCodeResult } from 'ngx-scanner-qrcode';
import { VisaService } from '../../services/visa.service';

@Component({
  selector: 'app-scan',
  standalone: true,
  imports: [CommonModule, NgxScannerQrcodeModule],
  templateUrl: './scan.component.html',
  styleUrls: ['./scan.component.scss'],
})
export class ScanComponent implements AfterViewInit, OnDestroy {
  @ViewChild('scanner') scanner!: NgxScannerQrcodeComponent;

  loading = false;
  private scanned = false;

  constructor(
    private router: Router,
    private visaService: VisaService
  ) {}

  ngAfterViewInit(): void {
    this.scanner.start();
  }

  onScanEvent(results: ScannerQRCodeResult[]): void {
    if (this.scanned || !results?.length) return;

    const value = results[0].value;
    if (!value) return;

    this.scanned = true;
    this.scanner.stop();
    this.loading = true;

    this.visaService.verifyQr(value).subscribe({
      next: (res) => {
        this.loading = false;
        console.log('Scan result:', res);
        alert(`Name: ${res.name}\nAge: ${res.age}`);
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        console.error('Verification error:', err);
        alert('Verification failed: ' + (err?.error?.message || err?.message || 'request error'));
        this.router.navigate(['/']);
      },
    });
  }

  cancel(): void {
    this.scanner.stop();
    this.router.navigate(['/']);
  }

  ngOnDestroy(): void {
    this.scanner?.stop();
  }
}
