import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {
  nid: string = '';
  navLinks: { label: string, url: string }[] = [];

  private linkMap: { [nid: string]: { label: string, url: string }[] } = {
    'n1684167': [
      { label: 'Google', url: 'https://www.google.com' },
      { label: 'YouTube', url: 'https://www.youtube.com' },
      { label: 'GitHub', url: 'https://github.com' },
      { label: 'Stack Overflow', url: 'https://stackoverflow.com' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com' }
    ],
    'admin123': [
      { label: 'Angular Docs', url: 'https://angular.io/docs' },
      { label: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
      { label: 'W3Schools', url: 'https://www.w3schools.com' },
      { label: 'Dev.to', url: 'https://dev.to' },
      { label: 'Reddit', url: 'https://www.reddit.com' }
    ]
  };

ngOnInit() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || '{}');
  this.nid = currentUser.nid || 'Guest';

  if (!this.linkMap[this.nid]) {
    this.linkMap[this.nid] = [
      { label: 'Home', url: '#' },
      { label: 'About', url: '#' },
      { label: 'Contact', url: '#' },
      { label: 'Help', url: '#' },
      { label: 'Support', url: '#' }
    ];
  }

  this.navLinks = this.linkMap[this.nid];
}

}
