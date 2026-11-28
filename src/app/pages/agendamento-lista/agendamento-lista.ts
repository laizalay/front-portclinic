import { DatePipe } from '@angular/common'
import { Icone } from '../../components/icone/icone';;
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
imimports: [Icone]Join } from 'rxjs';
import { Icone } from '../../components/icone/icone';
import { PainelLateral } from '../../components/painel-lateral/painel-lateral';
import { StatusBadge } from '../../components/status-badge/status-badge';
import { Agendamento, NOMES_STATUS } from '../../models/agendamento';
import { Profissional } from '../../models/profissional';
import { AgendamentoService } from '../../services/agendamento.service';
import { NotificacaoService } from '../../services/notificacao.service';
import { ProfissionalService } from '../../services/profissional.service';

// Tela "Agendamentos": tabela com filtros, detalhes e cancelamento.
@Component({
  imports: [RouterLink, DatePipe, Icone, PainelLateral, StatusBadge],
  selector: 'app-agendamento-lista',
  styleUrl: './agendamento-lista.css',
  templateUrl: './agendamento-lista.html',
})
export class AgendamentoLista implements OnInit {
  private readonly agendamentoService = inject(AgendamentoService);
  private readonly profissionalService = inject(ProfissionalService);
  private readonly notificacao = inject(NotificacaoService);

  protected readonly nomesStatus = NOMES_STATUS;

  protected readonly agendamentos = signal<Agendamento[]>([]);
  protected readonly profissionais = signal<Profissional[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');

  // Filtros
  protected readonly busca = signal('');
  protected readonly profissionalFiltro = signal(''); // id do profissional, '' = todos
  protected readonly dataFiltro = signal(''); // AAAA-MM-DD, '' = todas

  // Painel de detalhes
  protected readonly selecionado = signal<Agendamento | null>(null);
  protected readonly confirmandoCancelamento = signal(false);

  protected readonly filtrados = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    const profissionalId = this.profissionalFiltro();
    const data = this.dataFiltro();
    return this.agendamentos()
      .filter(
        (a) =>
          a.paciente.nome.toLowerCase().includes(termo) &&
          (profissionalId === '' || String(a.profissional.id) === profissionalId) &&
          (data === '' || a.data === data),
      )
      .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora)); // ordem da agenda
  });

  ngOnInit(): void {
    forkJoin({
      agendamentos: this.agendamentoService.listar(),
      profissionais: this.profissionalService.listar(),
    }).subscribe({
      next: ({ agendamentos, profissionais }) => {
        this.agendamentos.set(agendamentos);
        this.profissionais.set(profissionais);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set(
          'Não foi possível carregar os agendamentos. Verifique se o back-end está rodando.',
        );
        this.carregando.set(false);
      },
    });
  }

  protected abrirDetalhes(agendamento: Agendamento): void {
    this.confirmandoCancelamento.set(false);
    this.selecionado.set(agendamento);
  }

  protected cancelar(agendamento: Agendamento): void {
    this.agendamentoService.cancelar(agendamento).subscribe({
      next: (cancelado) => {
        // Troca o agendamento antigo pelo cancelado na lista da tela
        this.agendamentos.update((lista) =>
          lista.map((a) => (a.id === cancelado.id ? cancelado : a)),
        );
        this.selecionado.set(null);
        this.notificacao.mostrar('Agendamento cancelado.');
      },
      error: () => this.erro.set('Não foi possível cancelar o agendamento.'),
    });
  }

  // Os três métodos abaixo leem o valor digitado nos filtros
  protected atualizarBusca(evento: Event): void {
    this.busca.set((evento.target as HTMLInputElement).value);
  }

  protected atualizarProfissional(evento: Event): void {
    this.profissionalFiltro.set((evento.target as HTMLSelectElement).value);
  }

  protected atualizarData(evento: Event): void {
    this.dataFiltro.set((evento.target as HTMLInputElement).value);
  }
}
