import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // Importe RouterModule para os routerLinks
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule], // Adicione RouterModule aqui
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  logout(): void {
    this.apiService.removerToken(); // Remove o token do localStorage
    this.router.navigate(['/login']); // Redireciona para a página de login
  }
}
