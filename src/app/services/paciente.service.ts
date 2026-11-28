import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { environment } from '../../environments/environments';
import { PACIENTES_TESTE } from '../dados-de-teste';
import { Paciente } from '../models/paciente';

// Ponte entre as telas e os dados de pacientes.
// Cada método pergunta: estou no modo de teste? Se sim, usa a lista da memória.
// Se não, chama a API Java com o HttpClient.
@Service()
export class PacienteService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/pacientes`;

  // Cópia dos dados de teste (some ao recarregar a página)
  private pacientesDeTeste: Paciente[] = PACIENTES_TESTE.map((p) => ({ ...p }));
  private proximoId = PACIENTES_TESTE.length + 1;
  private readonly esperaSimulada = 300; // imita a demora de uma API de verdade (ms)

  // GET /api/pacientes
  listar(): Observable<Paciente[]> {
    if (environment.usarDadosDeTeste) {
      return of([...this.pacientesDeTeste]).pipe(delay(this.esperaSimulada));
    }
    return this.http.get<Paciente[]>(this.url);
  }

  // GET /api/pacientes/{id}
  buscarPorId(id: number): Observable<Paciente> {
    if (environment.usarDadosDeTeste) {
      const encontrado = this.pacientesDeTeste.find((p) => p.id === id);
      if (!encontrado) {
        return throwError(() => new Error('Paciente não encontrado.'));
      }
      return of({ ...encontrado }).pipe(delay(this.esperaSimulada));
    }
    return this.http.get<Paciente>(`${this.url}/${id}`);
  }

  // POST /api/pacientes
  cadastrar(paciente: Paciente): Observable<Paciente> {
    if (environment.usarDadosDeTeste) {
      const novo: Paciente = { ...paciente, id: this.proximoId++ };
      this.pacientesDeTeste = [novo, ...this.pacientesDeTeste];
      return of(novo).pipe(delay(this.esperaSimulada));
    }
    return this.http.post<Paciente>(this.url, paciente);
  }

  // PUT /api/pacientes/{id}
  atualizar(id: number, paciente: Paciente): Observable<Paciente> {
    if (environment.usarDadosDeTeste) {
      const atualizado: Paciente = { ...paciente, id };
      this.pacientesDeTeste = this.pacientesDeTeste.map((p) => (p.id === id ? atualizado : p));
      return of(atualizado).pipe(delay(this.esperaSimulada));
    }
    return this.http.put<Paciente>(`${this.url}/${id}`, paciente);
  }
}
