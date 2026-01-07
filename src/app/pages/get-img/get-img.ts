import { Component, OnInit } from '@angular/core';
import { Getimg } from '../../service/getimg';
import { SafeUrl, DomSanitizer } from '@angular/platform-browser';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-get-img',
  imports: [NgIf],
  templateUrl: './get-img.html',
  styleUrl: './get-img.css',
})
export class GetImg implements OnInit {

ngOnInit(): void {
  this.fetchImage();
}

  // 1. محاكاة ملف JSON اللي انت بعته
  jsonData = {
    "createdBy": "Eslam Khaled",
    "recId": 9,
    "dynamic_api_res": "https://i.ibb.co/JRByxhLK/kuroko-no-basket-manga-ends.jpg"
  };

  imageObjUrl: SafeUrl | null = null;

  constructor(
    private apiService: Getimg,
    private sanitizer: DomSanitizer // نستخدمه لتحويل الـ Blob لرابط قابل للعرض
  ) {}

  fetchImage() {
    // 2. استخراج الرابط من الـ JSON
    const url = this.jsonData.dynamic_api_res;

    // 3. عمل الـ GET Request
    this.apiService.getImageFromUrl(url).subscribe({
      next: (blobData: Blob) => {
        // تحويل البيانات الخام (Blob) إلى رابط يمكن عرضه في <img>
        const objectURL = URL.createObjectURL(blobData);
        this.imageObjUrl = this.sanitizer.bypassSecurityTrustUrl(objectURL);
        console.log('تم جلب الصورة بنجاح!', blobData);
      },
      error: (err) => {
        console.error('حدث خطأ أثناء الجلب', err);
      }
    });
  }


}
