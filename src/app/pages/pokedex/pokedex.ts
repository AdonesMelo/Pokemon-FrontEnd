import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { forkJoin } from 'rxjs'; // Usado para fazer várias chamadas de API ao mesmo tempo

@Component({
  selector: 'app-pokedex',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pokedex.html',
  styleUrl: './pokedex.css'
})
export class PokedexComponent implements OnInit {

  pokemons: any[] = [];
  favoritos = new Set<number>(); // Guarda os IDs dos Pokémon favoritos
  paginaAtual: number = 1;
  totalPaginas: number = 1;
  filtroNome: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  // Função principal que carrega os dados da página
  carregarDados(): void {
    // Fazer as duas chamadas (lista de pokémon e lista de favoritos) em paralelo
    forkJoin({
      pokemonsResp: this.apiService.getPokemons(this.paginaAtual, 12, this.filtroNome),
      favoritosResp: this.apiService.getFavoritos()
    }).subscribe({
      next: ({ pokemonsResp, favoritosResp }) => {
        // Guarda os dados da paginação e da lista
        this.pokemons = pokemonsResp.items;
        this.paginaAtual = pokemonsResp.page;
        this.totalPaginas = pokemonsResp.pages;

        // Guarda os IDs dos favoritos para consulta rápida
        this.favoritos.clear();
        favoritosResp.favoritos.forEach((p: any) => this.favoritos.add(p.id));

        // **CORREÇÃO DA ESTRELA**: Adiciona a propriedade 'isFavorito' a cada pokémon da lista
        this.pokemons.forEach(p => p.isFavorito = this.favoritos.has(p.id));
      },
      error: (erro: any) => {
        console.error('Erro ao carregar dados:', erro);
        alert('Não foi possível carregar os dados da Pokédex.');
      }
    });
  }

  // Função para alternar o estado de favorito
  toggleFavorito(pokemon: any): void {
    const isCurrentlyFavorito = pokemon.isFavorito;
    const request = isCurrentlyFavorito
      ? this.apiService.desfavoritar(pokemon.id)
      : this.apiService.favoritar(pokemon.id);

    request.subscribe({
      next: () => {
        // Atualiza o estado localmente para a estrela mudar de cor instantaneamente
        pokemon.isFavorito = !isCurrentlyFavorito;
        if (pokemon.isFavorito) {
          this.favoritos.add(pokemon.id);
        } else {
          this.favoritos.delete(pokemon.id);
        }
      },
      error: (erro: any) => {
        console.error('Erro ao favoritar:', erro);
        alert('Não foi possível alterar o status de favorito.');
      }
    });
  }

  // Funções de paginação e filtro (não mudam)
  proximaPagina(): void {
    if (this.paginaAtual < this.totalPaginas) {
      this.paginaAtual++;
      this.carregarDados();
    }
  }

  paginaAnterior(): void {
    if (this.paginaAtual > 1) {
      this.paginaAtual--;
      this.carregarDados();
    }
  }

  aplicarFiltro(): void {
    this.paginaAtual = 1;
    this.carregarDados();
  }
}

