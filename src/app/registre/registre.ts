import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registre',
  imports: [],
  templateUrl: './registre.html',
  styleUrl: './registre.css',
})
export class Registre {
  constructor(private router: Router) {}
  goToLogin() {
    const container = document.getElementById('hide');
    if (container) {
      container.style.display = 'none';
      container.style.marginTop='100px'    }
    this.router.navigate(['/login']);
  }
}
