import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class Getimg {

  http=inject(HttpClient)

  // دالة لجلب الصورة كملف (Blob)
  getImageFromUrl(url: string): Observable<Blob> {
    // مهم جداً: تحديد responseType كـ 'blob' لأن الرابط يعود بصورة وليس JSON
    return this.http.get(url, { responseType: 'blob' });
  }


}
