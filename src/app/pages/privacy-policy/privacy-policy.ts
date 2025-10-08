import { Component } from '@angular/core';

@Component({
  selector: 'app-privacy-policy',
  imports: [],
  templateUrl: './privacy-policy.html',
  styleUrl: './privacy-policy.css'
})
export class PrivacyPolicy {

  fileName: string = 'tiktokgzVkL92x8O3AqR0pBk1JOqhU9Qqfl4nT.txt';
  fileContent: string = 'tiktok-developers-site-verification=gzVkL92x8O3AqR0pBk1JOqhU9Qqfl4nT';

  downloadTextFile() {
    const content = this.fileContent;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = this.fileName;
    a.click();

    window.URL.revokeObjectURL(url);
  }
}
