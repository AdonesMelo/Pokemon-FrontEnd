import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://127.0.0.1:5000/api';

  constructor(private http: HttpClient) { }

  // --- MÉTODOS DE AUTENTICAÇÃO ---
  login(dadosLogin: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, dadosLogin);
  }
  guardarToken(token: string): void { localStorage.setItem('pokemon-token', token); }
  obterToken(): string | null { return localStorage.getItem('pokemon-token'); }
  removerToken(): void { localStorage.removeItem('pokemon-token'); }

  // --- MÉTODOS DA POKÉDEX ---
  getPokemons(page: number = 1, per_page: number = 12, nome: string = ''): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('per_page', per_page.toString());
    if (nome) {
      params = params.set('nome', nome);
    }
    return this.http.get(`${this.apiUrl}/pokemon/listagem`, { params });
  }

  // --- NOVOS MÉTODOS PARA FAVORITAR ---
  getFavoritos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/pokemon/favoritos`);
  }

  favoritar(pokemonId: number): Observable<any> {
    // A API espera um corpo vazio para o POST, por isso enviamos {}
    return this.http.post(`${this.apiUrl}/pokemon/${pokemonId}/favoritar`, {});
  }

  desfavoritar(pokemonId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/pokemon/${pokemonId}/favoritar`);
  }

  // --- MÉTODOS DA EQUIPA DE BATALHA ---
  getGrupo(): Observable<any> {
    return this.http.get(`${this.apiUrl}/pokemon/grupo`);
  }

  montarGrupo(ids: number[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/pokemon/grupo`, { grupo: ids });
  }
}

