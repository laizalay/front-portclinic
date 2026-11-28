import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Icone } from '../../components/icone/icone';
import { PainelLateral } from '../../components/painel-lateral/painel-lateral';
import { StatusBadge } from '../../components/status-badge/status-badge';
import { Agendamento } from '../../models/agendamento';
import { ESPECIALIDADES, Profissional } from '../../models/profissional';
import { IniciaisPipe } from '../../pipes/iniciais-pipe';
import { AgendamentoService } from '../../services/agendamento.service';
import { ProfissionalService } from '../../services/profissional.service';
import { horariosLivres, proximosDiasUteis } from '../../utils/agenda';

// Tela "Profissionais": cartões com busca, filtro por especialidade e painel de detalhes.
@Component({
  imports: [RouterLink, DatePipe, Icone, PainelLateral, StatusBadge, IniciaisPipe],
  selector: 'app-profissional-lista',
  styleUrl: './profissional-lista.css',
  templateUrl: './profissional-lista.html',
})
export class ProfissionalLista implements OnInit {
  private readonly profissionalService = inject(ProfissionalService);
  private readonly agendamentoService = inject(AgendamentoService);

  protected readonly especialidades = ESPECIALIDADES;

  protected readonly profissionais = signal<Profissional[]>([]);
  private readonly agendamentos = signal<Agendamento[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');
  protected readonly busca = signal('');
  protected readonly especialidade = signal(''); // '' = todas
  protected readonly selecionado = signal<Profissional | null>(null);

  protected readonly filtrados = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    const especialidade = this.especialidade();
    return this.profissionais().filter(
      (p) =>
        p.nome.toLowerCase().includes(termo) &&
        (especialidade === '' || p.especialidade === especialidade),
    );
  });

  // Próximos horários livres do profissional aberto no painel (até 6)
  protected readonly proximosHorarios = computed(() => {
    const profissional = this.selecionado();
    if (!profissional?.id || !profissional.ativo) {
      return [];
    }
    const resultado: { data: string; hora: string }[] = [];
    for (const data of proximosDiasUteis(5)) {
      for (const hora of horariosLivres(this.agendamentos(), profissional.id, data)) {
        resultado.push({ data, hora });
      }
    }
    return resultado.slice(0, 6);
  });

  ngOnInit(): void {
    // forkJoin faz os dois pedidos ao mesmo tempo e espera os dois terminarem
    forkJoin({
      profissionais: this.profissionalService.listar(),
      agendamentos: this.agendamentoService.listar(),
    }).subscribe({
      next: ({ profissionais, agendamentos }) => {
        this.profissionais.set(profissionais);
        this.agendamentos.set(agendamentos);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set(
          'Não foi possível carregar os profissionais. Verifique se o back-end está rodando.',
        );
        this.carregando.set(false);
      },
    });
  }

  // Quantos horários livres o profissional tem nos próximos 5 dias úteis (aparece no cartão)
  protected totalHorariosLivres(profissional: Profissional): number {
    if (!profissional.id || !profissional.ativo) {
      return 0;
    }
    return proximosDiasUteis(5).reduce(
      (total, data) => total + horariosLivres(this.agendamentos(), profissional.id!, data).length,
      0,
    );
  }

  protected atualizarBusca(evento: Event): void {
    this.busca.set((evento.target as HTMLInputElement).value);
  }

  protected atualizarEspecialidade(evento: Event): void {
    this.especialidade.set((evento.target as HTMLSelectElement).value);
  }
}
