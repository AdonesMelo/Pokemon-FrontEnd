import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ApiService } from '../../services/api';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  
  favoritos: any[] = [];
  equipaBatalha: any[] = []; // Para guardar a equipa atual
  selecionados = new Set<number>(); // Para guardar os IDs selecionados nos checkboxes

  constructor(private apiService: ApiService) {}

  // Este método é executado assim que o componente carrega
  ngOnInit(): void {
    this.carregarDados();
  }

  // Carrega os favoritos e a equipa de batalha ao mesmo tempo
  carregarDados(): void {
    // Usamos forkJoin para fazer as duas requisições em paralelo
    forkJoin({
      favoritosResp: this.apiService.getFavoritos(),
      equipaResp: this.apiService.getGrupo()
    }).subscribe({
      next: ({ favoritosResp, equipaResp }) => {
        this.favoritos = favoritosResp.favoritos;
        this.equipaBatalha = equipaResp.grupo;

        // Limpa a seleção anterior e preenche com a equipa atual para marcar os checkboxes corretos
        this.selecionados.clear();
        this.equipaBatalha.forEach(p => this.selecionados.add(p.id));
      },
      error: (erro: any) => {
        console.error('Erro ao carregar dados:', erro);
        alert('Não foi possível carregar os seus dados. Tente fazer login novamente.');
      }
    });
  }

  // Função chamada quando um checkbox é alterado no HTML
  toggleSelecao(pokemonId: number): void {
    if (this.selecionados.has(pokemonId)) {
      this.selecionados.delete(pokemonId);
    } else {
      // Impede a seleção de mais de 6 Pokémon
      if (this.selecionados.size < 6) {
        this.selecionados.add(pokemonId);
      } else {
        alert('Você só pode selecionar até 6 Pokémon para a sua equipa de batalha.');
        // Forçamos a recarga dos dados para desmarcar visualmente o checkbox extra
        this.carregarDados(); 
      }
    }
  }

  // Função para salvar a nova equipa
  salvarEquipa(): void {
    // Converte o Set de IDs num array para enviar para a API
    const idsParaSalvar = Array.from(this.selecionados);
    this.apiService.montarGrupo(idsParaSalvar).subscribe({
      next: () => {
        alert('Equipa de batalha salva com sucesso!');
        // Recarrega os dados para mostrar a equipa atualizada no topo da página
        this.carregarDados();
      },
      error: (erro: any) => {
        console.error('Erro ao salvar a equipa:', erro);
        alert('Erro ao salvar a equipa: ' + (erro.error.message || 'Tente novamente.'));
      }
    });
  }
}

