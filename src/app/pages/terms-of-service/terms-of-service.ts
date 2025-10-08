import { Component } from '@angular/core';

@Component({
  selector: 'app-terms-of-service',
  imports: [],
  templateUrl: './terms-of-service.html',
  styleUrl: './terms-of-service.css'
})
export class TermsOfService {

  fileName: string = 'tiktokeSAljq7UVleVMf3N8BsY0g6p9xhOqMSS.txt';
  fileContent: string = 'tiktok-developers-site-verification=eSAljq7UVleVMf3N8BsY0g6p9xhOqMSS';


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
