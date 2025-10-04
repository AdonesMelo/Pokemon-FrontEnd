import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { forkJoin } from 'rxjs'; // Importamos o forkJoin para fazer chamadas em paralelo

@Component({
  selector: 'app-pokedex',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pokedex.html',
  styleUrl: './pokedex.css'
})
export class PokedexComponent implements OnInit {

  pokemons: any[] = [];
  paginaAtual: number = 1;
  totalPaginas: number = 1;
  filtroNome: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  // Função ATUALIZADA para carregar Pokémon E Favoritos ao mesmo tempo
  carregarDados(): void {
    // Usamos forkJoin para fazer as duas requisições em paralelo
    forkJoin({
      pokemonsResp: this.apiService.getPokemons(this.paginaAtual, 12, this.filtroNome),
      favoritosResp: this.apiService.getFavoritos()
    }).subscribe({
      next: ({ pokemonsResp, favoritosResp }) => {
        // Criamos um conjunto (Set) com os IDs dos favoritos para uma pesquisa rápida
        const favoriteIds = new Set(favoritosResp.favoritos.map((p: any) => p.id));

        // Mapeamos a lista de pokémons e adicionamos a propriedade 'isFavorito'
        this.pokemons = pokemonsResp.items.map((pokemon: any) => ({
          ...pokemon,
          isFavorito: favoriteIds.has(pokemon.id)
        }));

        // Atualizamos as informações de paginação
        this.paginaAtual = pokemonsResp.page;
        this.totalPaginas = pokemonsResp.pages;
      },
      error: (erro) => {
        console.error('Erro ao carregar dados:', erro);
        alert('Não foi possível carregar os dados da Pokédex.');
      }
    });
  }

  // Função ATUALIZADA para alternar o estado do favorito
  toggleFavorito(pokemon: any): void {
    const isFavorito = pokemon.isFavorito;

    const request = isFavorito 
      ? this.apiService.desfavoritar(pokemon.id) 
      : this.apiService.favoritar(pokemon.id);

    request.subscribe({
      next: () => {
        // Atualiza o estado do Pokémon localmente para a estrela mudar de cor instantaneamente
        pokemon.isFavorito = !isFavorito;
      },
      error: (erro) => {
        console.error('Erro ao favoritar:', erro);
        alert('Não foi possível atualizar o estado do favorito.');
      }
    });
  }

  // Funções de Paginação e Filtro (sem alterações)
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

