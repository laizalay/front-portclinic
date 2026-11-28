import { DatePipe } from '@angular/common'
import { Icone } from '../../components/icone/icone';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { StatusBadge } from '../../components/status-badge/status-badge';
import { Agendamento, NOMES_STATUS } from '../../models/agendamento';
import { Paciente } from '../../models/paciente';
import { Profissional } from '../../models/profissional';
import { AgendamentoService } from '../../services/agendamento.service';
import { PacienteService } from '../../services/paciente.service';
import { ProfissionalService } from '../../services/profissional.service';
import { hoje } from '../../utils/agenda';

// Tela inicial: números da clínica, atalhos e próximos agendamentos.
@Component({
  imports: [RouterLink, DatePipe, Icone, StatusBadge],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private readonly pacienteService = inject(PacienteService);
  private readonly profissionalService = inject(ProfissionalService);
  private readonly agendamentoService = inject(AgendamentoService);

  protected readonly hoje = hoje();
  protected readonly nomesStatus = NOMES_STATUS;

  private readonly pacientes = signal<Paciente[]>([]);
  private readonly profissionais = signal<Profissional[]>([]);
  private readonly agendamentos = signal<Agendamento[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');

  // Agendamentos ativos (não cancelados) de hoje, em ordem de horário
  private readonly agendamentosDeHoje = computed(() =>
    this.agendamentos()
      .filter((a) => a.data === this.hoje && a.status !== 'CANCELADO')
      .sort((a, b) => a.hora.localeCompare(b.hora)),
  );

  // Próximos 5 agendamentos com status "Agendado", de hoje em diante
  protected readonly proximos = computed(() =>
    this.agendamentos()
      .filter((a) => a.status === 'AGENDADO' && a.data >= this.hoje)
      .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora))
      .slice(0, 5),
  );

  // Os 4 cartões de números do topo
  protected readonly cartoes = computed(() => {
    const deHoje = this.agendamentosDeHoje();
    const horaAtual = new Date().toTimeString().slice(0, 5); // "HH:mm" do relógio do computador
    const proximoHoje = deHoje.find(
      (a) => a.status === 'AGENDADO' && a.hora.slice(0, 5) >= horaAtual,
    );
    const futuros = this.agendamentos().filter(
      (a) => a.status === 'AGENDADO' && a.data >= this.hoje,
    );
    return [
      {
        rotulo: 'Pacientes cadastrados',
        valor: this.pacientes().length,
        nota: 'Ver lista de pacientes',
        icone: 'users',
        cor: 'blue',
        link: '/pacientes',
      },
      {
        rotulo: 'Profissionais',
        valor: this.profissionais().length,
        nota: `${this.profissionais().filter((p) => p.ativo).length} ativos`,
        icone: 'doctor',
        cor: 'violet',
        link: '/profissionais',
      },
      {
        rotulo: 'Agendamentos hoje',
        valor: deHoje.length,
        nota: proximoHoje ? `Próximo às ${proximoHoje.hora.slice(0, 5)}` : 'Nenhum pendente hoje',
        icone: 'calendar',
        cor: 'green',
        link: '/agendamentos',
      },
      {
        rotulo: 'Agendamentos futuros',
        valor: futuros.length,
        nota: 'A partir de hoje',
        icone: 'clock',
        cor: 'amber',
        link: '/agendamentos',
      },
    ];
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
      },
      error: () => {
        this.erro.set('Não foi possível carregar os dados. Verifique se o back-end está rodando.');
        this.carregando.set(false);
      },
    });
  }
}
