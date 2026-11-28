import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from '../../components/icone/icone';
import { PainelLateral } from '../../components/painel-lateral/painel-lateral';
import { StatusBadge } from '../../components/status-badge/status-badge';
import { Paciente } from '../../models/paciente';
import { CpfPipe } from '../../pipes/cpf-pipe';
import { IniciaisPipe } from '../../pipes/iniciais-pipe';
import { PacienteService } from '../../services/paciente.service';

// Tela "Pacientes": tabela com busca e painel de detalhes.
@Component({
  imports: [RouterLink, DatePipe, Icone, PainelLateral, StatusBadge, CpfPipe, IniciaisPipe],
  selector: 'app-paciente-lista',
  styleUrl: './paciente-lista.css',
  templateUrl: './paciente-lista.html',
})
export class PacienteLista implements OnInit {
  private readonly pacienteService = inject(PacienteService);

  // Estado da tela (signals: quando mudam, o HTML se atualiza sozinho)
  protected readonly pacientes = signal<Paciente[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');
  protected readonly busca = signal('');
  protected readonly selecionado = signal<Paciente | null>(null); // paciente aberto no painel

  // Lista filtrada pela busca (por nome ou CPF)
  protected readonly filtrados = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    const numeros = termo.replace(/\D/g, '');
    return this.pacientes().filter(
      (p) =>
        p.nome.toLowerCase().includes(termo) || (numeros.length > 0 && p.cpf.includes(numeros)),
    );
  });

  ngOnInit(): void {
    this.pacienteService.listar().subscribe({
      next: (lista) => {
        this.pacientes.set(lista);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set(
          'Não foi possível carregar os pacientes. Verifique se o back-end está rodando.',
        );
        this.carregando.set(false);
      },
    });
  }

  protected atualizarBusca(evento: Event): void {
    this.busca.set((evento.target as HTMLInputElement).value);
  }
}
