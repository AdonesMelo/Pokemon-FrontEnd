import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  senha: string = '';

  // Injete o Router no construtor
  constructor(private apiService: ApiService, private router: Router) {}

  fazerLogin(): void {
    if (!this.email || !this.senha) {
      alert('Por favor, preencha o email e a senha.');
      return;
    }

    const dadosLogin = {
      email: this.email,
      senha: this.senha
    };

    this.apiService.login(dadosLogin).subscribe({
      next: (resposta: any) => {
        console.log('Login bem-sucedido!', resposta);
        
        // Chame o método para guardar o token
        this.apiService.guardarToken(resposta.token);
        
        alert('Login realizado com sucesso! Redirecionando...');

        // Redirecione o utilizador para uma página de dashboard (que criaremos depois)
        this.router.navigate(['/dashboard']);
      },
      error: (erro: any) => {
        console.error('Erro no login:', erro);
        const mensagemErro = erro.error.message || erro.error.mensagem || 'Credenciais inválidas.';
        alert('Erro no login: ' + mensagemErro);
      }
    });
  }
}