import { DatePipe } from '@angular/common'
import { Icone } from '../../components/icone/icone';;
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
imimports: [Icone]Join } from 'rxjs';
import { Icone } from '../../components/icone/icone';
import { Agendamento } from '../../models/agendamento';
import { Paciente } from '../../models/paciente';
import { ESPECIALIDADES, Profissional } from '../../models/profissional';
import { CpfPipe } from '../../pipes/cpf-pipe';
import { IniciaisPipe } from '../../pipes/iniciais-pipe';
import { AgendamentoService } from '../../services/agendamento.service';
import { NotificacaoService } from '../../services/notificacao.service';
import { PacienteService } from '../../services/paciente.service';
import { ProfissionalService } from '../../services/profissional.service';
import { horariosLivres, proximosDiasUteis } from '../../utils/agenda';

// Assistente de novo agendamento em 4 etapas, como no protótipo:
// 1 Paciente, 2 Profissional, 3 Horário, 4 Confirmar.
@Component({
  imports: [RouterLink, DatePipe, Icone, CpfPipe, IniciaisPipe],
  selector: 'app-agendamento-form',
  styleUrl: './agendamento-form.css',
  templateUrl: './agendamento-form.html',
})
export class AgendamentoForm implements OnInit {
  private readonly pacienteService = inject(PacienteService);
  private readonly profissionalService = inject(ProfissionalService);
  private readonly agendamentoService = inject(AgendamentoService);
  private readonly notificacao = inject(NotificacaoService);
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly especialidades = ESPECIALIDADES;
  protected readonly nomesEtapas = ['Paciente', 'Profissional', 'Horário', 'Confirmar'];
  protected readonly titulosEtapas = [
    'Selecionar paciente',
    'Selecionar profissional',
    'Selecionar horário',
    'Confirmar agendamento',
  ];
  protected readonly dias = proximosDiasUteis(5); // próximos 5 dias úteis

  // Dados carregados dos services
  private readonly pacientes = signal<Paciente[]>([]);
  private readonly profissionais = signal<Profissional[]>([]);
  private readonly agendamentos = signal<Agendamento[]>([]);
  protected readonly carregando = signal(true);
  protected readonly salvando = signal(false);
  protected readonly erro = signal('');

  // Escolhas feitas em cada etapa
  protected readonly etapa = signal(1);
  protected readonly buscaPaciente = signal('');
  protected readonly pacienteId = signal<number | null>(null);
  protected readonly especialidade = signal('');
  protected readonly profissionalId = signal<number | null>(null);
  protected readonly dia = signal(this.dias[0]);
  protected readonly hora = signal('');

  // Valores calculados a partir das escolhas
  protected readonly paciente = computed(() =>
    this.pacientes().find((p) => p.id === this.pacienteId()),
  );
  protected readonly profissional = computed(() =>
    this.profissionais().find((p) => p.id === this.profissionalId()),
  );
  protected readonly pacientesFiltrados = computed(() => {
    const termo = this.buscaPaciente().trim().toLowerCase();
    return this.pacientes().filter((p) => p.nome.toLowerCase().includes(termo));
  });
  // Só profissionais ATIVOS da especialidade escolhida
  protected readonly profissionaisDaEspecialidade = computed(() =>
    this.profissionais().filter((p) => p.ativo && p.especialidade === this.especialidade()),
  );
  protected readonly horariosDoDia = computed(() => {
    const id = this.profissionalId();
    return id === null ? [] : horariosLivres(this.agendamentos(), id, this.dia());
  });
  // O botão "Continuar" só fica ativo quando a etapa atual foi preenchida
  protected readonly podeContinuar = computed(() => {
    switch (this.etapa()) {
      case 1:
        return !!this.paciente();
      case 2:
        return !!this.profissional();
      case 3:
        return this.hora() !== '';
      default:
        return true;
    }
  });

  ngOnInit(): void {
    forkJoin({
      pacientes: this.pacienteService.listar(),
      profissionais: this.profissionalService.listar(),
      agendamentos: this.agendamentoService.listar(),
    }).subscribe({
      next: ({ pacientes, profissionais, agendamentos }) => {
        this.pacientes.set(pacientes);
        this.profissionais.set(profissionais);
        this.agendamentos.set(agendamentos);
        this.carregando.set(false);
        this.preSelecionarProfissional();
      },
      error: () => {
        this.erro.set('Não foi possível carregar os dados. Verifique se o back-end está rodando.');
        this.carregando.set(false);
      },
    });
  }

  // Se veio da tela de profissionais (?profissional=2), já deixa o profissional escolhido
  private preSelecionarProfissional(): void {
    const id = Number(this.rota.snapshot.queryParamMap.get('profissional'));
    const escolhido = this.profissionais().find((p) => p.id === id && p.ativo);
    if (escolhido) {
      this.especialidade.set(escolhido.especialidade);
      this.profissionalId.set(id);
    }
  }

  protected atualizarBusca(evento: Event): void {
    this.buscaPaciente.set((evento.target as HTMLInputElement).value);
  }

  protected escolherEspecialidade(evento: Event): void {
    this.especialidade.set((evento.target as HTMLSelectElement).value);
    this.profissionalId.set(null); // trocou a especialidade: escolhe o profissional de novo
    this.hora.set('');
  }

  protected escolherProfissional(id: number | undefined): void {
    this.profissionalId.set(id ?? null);
    this.hora.set('');
  }

  protected escolherDia(data: string): void {
    this.dia.set(data);
    this.hora.set('');
  }

  protected voltar(): void {
    if (this.etapa() === 1) {
      this.router.navigate(['/agendamentos']);
    } else {
      this.etapa.update((n) => n - 1);
    }
  }

  protected avancar(): void {
    if (this.podeContinuar()) {
      this.etapa.update((n) => n + 1);
    }
  }

  protected confirmar(): void {
    const paciente = this.paciente();
    const profissional = this.profissional();
    if (!paciente || !profissional || !this.hora()) {
      return;
    }

    const novo: Agendamento = {
      paciente,
      profissional,
      data: this.dia(),
      hora: this.hora(),
      status: 'AGENDADO',
    };

    this.salvando.set(true);
    this.erro.set('');
    this.agendamentoService.cadastrar(novo).subscribe({
      next: () => {
        this.notificacao.mostrar('Agendamento confirmado com sucesso.');
        this.router.navigate(['/agendamentos']);
      },
      error: () => {
        this.erro.set(
          'Não foi possível confirmar. O horário pode ter sido ocupado, escolha outro.',
        );
        this.salvando.set(false);
      },
    });
  }
}
