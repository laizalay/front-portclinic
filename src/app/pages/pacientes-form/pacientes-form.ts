import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Icone } from '../../components/icone/icone';
import { Paciente } from '../../models/paciente';
import { NotificacaoService } from '../../services/notificacao.service';
import { PacienteService } from '../../services/paciente.service';

// Formulário de paciente. Serve para CADASTRAR (/pacientes/novo)
// e para EDITAR (/pacientes/:id/editar).
@Component({
  imports: [ReactiveFormsModule, RouterLink, Icone],
  selector: 'app-pacientes-form',
  styleUrl: './pacientes-form.css',
  templateUrl: './pacientes-form.html',
})
export class PacientesForm implements OnInit {
  private readonly pacienteService = inject(PacienteService);
  private readonly notificacao = inject(NotificacaoService);
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly idEmEdicao = signal<number | null>(null);
  protected readonly carregando = signal(false);
  protected readonly salvando = signal(false);
  protected readonly tentouSalvar = signal(false); // mostra o alerta vermelho do topo
  protected readonly erro = signal('');

  // Campos e regras. Todos obrigatórios, como no protótipo.
  protected readonly formulario = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/)]],
    dataNascimento: ['', Validators.required],
    telefone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    endereco: ['', Validators.required],
  });

  ngOnInit(): void {
    // Se o endereço tiver um :id, estamos editando
    const id = this.rota.snapshot.paramMap.get('id');
    if (id) {
      this.idEmEdicao.set(Number(id));
      this.carregando.set(true);
      this.pacienteService.buscarPorId(Number(id)).subscribe({
        next: (paciente) => {
          this.formulario.patchValue(paciente); // preenche os campos
          this.carregando.set(false);
        },
        error: () => {
          this.erro.set('Paciente não encontrado.');
          this.carregando.set(false);
        },
      });
    }
  }

  // O HTML usa para saber se mostra o erro embaixo de um campo
  protected campoInvalido(nome: string): boolean {
    const campo = this.formulario.get(nome);
    return !!campo && campo.invalid && campo.touched;
  }

  protected salvar(): void {
    this.tentouSalvar.set(true);
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const valores = this.formulario.getRawValue();
    const paciente: Paciente = {
      ...valores,
      nome: valores.nome.trim(),
      cpf: valores.cpf.replace(/\D/g, ''), // guarda só os números
    };

    this.salvando.set(true);
    const id = this.idEmEdicao();
    const pedido =
      id === null
        ? this.pacienteService.cadastrar(paciente)
        : this.pacienteService.atualizar(id, paciente);

    pedido.subscribe({
      next: () => {
        this.notificacao.mostrar(
          id === null ? 'Paciente cadastrado com sucesso.' : 'Cadastro atualizado com sucesso.',
        );
        this.router.navigate(['/pacientes']);
      },
      error: () => {
        this.erro.set('Não foi possível salvar. Verifique os dados e se o back-end está rodando.');
        this.salvando.set(false);
      },
    });
  }
}
