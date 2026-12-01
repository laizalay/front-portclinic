import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { environment } from '../../environments/environments';
import { AGENDAMENTOS_TESTE } from '../dados-de-teste';
import { Agendamento } from '../models/agendamento';

// Ponte entre as telas e os dados de agendamentos.
@Service()
export class AgendamentoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/agendamentos`;

  private agendamentosDeTeste: Agendamento[] = AGENDAMENTOS_TESTE.map((a) => ({ ...a }));
  private proximoId = AGENDAMENTOS_TESTE.length + 1;
  private readonly esperaSimulada = 300;

  // GET /agendamentos
  listar(): Observable<Agendamento[]> {
    if (environment.usarDadosDeTeste) {
      return of([...this.agendamentosDeTeste]).pipe(delay(this.esperaSimulada));
    }
    return this.http.get<Agendamento[]>(this.url);
  }

  // POST /agendamentos
  cadastrar(agendamento: Agendamento): Observable<Agendamento> {
    if (environment.usarDadosDeTeste) {
      // Regra: o mesmo profissional não pode ter dois agendamentos no mesmo dia e hora
      const ocupado = this.agendamentosDeTeste.some(
        (a) =>
          a.profissional.id === agendamento.profissional.id &&
          a.data === agendamento.data &&
          a.hora === agendamento.hora &&
          a.status !== 'CANCELADO',
      );
      if (ocupado) {
        return throwError(() => new Error('Este horário já está ocupado.'));
      }
      const novo: Agendamento = { ...agendamento, id: this.proximoId++ };
      this.agendamentosDeTeste = [novo, ...this.agendamentosDeTeste];
      return of(novo).pipe(delay(this.esperaSimulada));
    }
    return this.http.post<Agendamento>(this.url, agendamento);
  }

  // PUT /agendamentos/{id}
  atualizar(id: number, agendamento: Agendamento): Observable<Agendamento> {
    if (environment.usarDadosDeTeste) {
      const atualizado: Agendamento = { ...agendamento, id };
      this.agendamentosDeTeste = this.agendamentosDeTeste.map((a) =>
        a.id === id ? atualizado : a,
      );
      return of(atualizado).pipe(delay(this.esperaSimulada));
    }
    return this.http.put<Agendamento>(`${this.url}/${id}`, agendamento);
  }

  // PUT /agendamentos/{id}/cancelar
  // O back muda o status para CANCELADO e devolve o agendamento atualizado.
  cancelar(agendamento: Agendamento): Observable<Agendamento> {
    if (environment.usarDadosDeTeste) {
      return this.atualizar(agendamento.id!, { ...agendamento, status: 'CANCELADO' });
    }
    return this.http.put<Agendamento>(`${this.url}/${agendamento.id}/cancelar`, {});
  }
}