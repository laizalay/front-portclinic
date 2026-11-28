import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { environment } from '../../environments/environments';
import { PROFISSIONAIS_TESTE } from '../dados-de-teste';
import { Profissional } from '../models/profissional';

// Ponte entre as telas e os dados de profissionais. Mesmo padrão do PacienteService.
@Service()
export class ProfissionalService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/profissionais`;

  private profissionaisDeTeste: Profissional[] = PROFISSIONAIS_TESTE.map((p) => ({ ...p }));
  private proximoId = PROFISSIONAIS_TESTE.length + 1;
  private readonly esperaSimulada = 300;

  // GET /api/profissionais
  listar(): Observable<Profissional[]> {
    if (environment.usarDadosDeTeste) {
      return of([...this.profissionaisDeTeste]).pipe(delay(this.esperaSimulada));
    }
    return this.http.get<Profissional[]>(this.url);
  }

  // GET /api/profissionais/{id}
  buscarPorId(id: number): Observable<Profissional> {
    if (environment.usarDadosDeTeste) {
      const encontrado = this.profissionaisDeTeste.find((p) => p.id === id);
      if (!encontrado) {
        return throwError(() => new Error('Profissional não encontrado.'));
      }
      return of({ ...encontrado }).pipe(delay(this.esperaSimulada));
    }
    return this.http.get<Profissional>(`${this.url}/${id}`);
  }

  // POST /api/profissionais
  cadastrar(profissional: Profissional): Observable<Profissional> {
    if (environment.usarDadosDeTeste) {
      const novo: Profissional = { ...profissional, id: this.proximoId++ };
      this.profissionaisDeTeste = [novo, ...this.profissionaisDeTeste];
      return of(novo).pipe(delay(this.esperaSimulada));
    }
    return this.http.post<Profissional>(this.url, profissional);
  }

  // PUT /api/profissionais/{id}
  atualizar(id: number, profissional: Profissional): Observable<Profissional> {
    if (environment.usarDadosDeTeste) {
      const atualizado: Profissional = { ...profissional, id };
      this.profissionaisDeTeste = this.profissionaisDeTeste.map((p) =>
        p.id === id ? atualizado : p,
      );
      return of(atualizado).pipe(delay(this.esperaSimulada));
    }
    return this.http.put<Profissional>(`${this.url}/${id}`, profissional);
  }
}
