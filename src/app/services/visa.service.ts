import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ScanResult {
  name: string;
  age: number;
}

@Injectable({ providedIn: 'root' })
export class VisaService {
  private readonly apiBase = environment.apiBase;

  constructor(private http: HttpClient) {}

  verifyQr(value: string): Observable<ScanResult> {
    return this.http.get<ScanResult>(`${this.apiBase}/api/qr/scan`, {
      params: { value },
    });
  }
}
