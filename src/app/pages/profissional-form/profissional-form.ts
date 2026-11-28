import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Icone } from '../../components/icone/icone';
import { ESPECIALIDADES, Profissional } from '../../models/profissional';
import { NotificacaoService } from '../../services/notificacao.service';
import { ProfissionalService } from '../../services/profissional.service';

// Formulário de profissional: cadastrar (/profissionais/novo) e editar (/profissionais/:id/editar).
// Segue o mesmo modelo do formulário de pacientes.
@Component({
  imports: [ReactiveFormsModule, RouterLink, Icone],
  selector: 'app-profissional-form',
  styleUrl: './profissional-form.css',
  templateUrl: './profissional-form.html',
})
export class ProfissionalForm implements OnInit {
  private readonly profissionalService = inject(ProfissionalService);
  private readonly notificacao = inject(NotificacaoService);
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly especialidades = ESPECIALIDADES;

  protected readonly idEmEdicao = signal<number | null>(null);
  protected readonly carregando = signal(false);
  protected readonly salvando = signal(false);
  protected readonly tentouSalvar = signal(false);
  protected readonly erro = signal('');

  protected readonly formulario = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    especialidade: ['', Validators.required],
    registro: ['', Validators.required],
    telefone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    ativo: [true],
  });

  ngOnInit(): void {
    const id = this.rota.snapshot.paramMap.get('id');
    if (id) {
      this.idEmEdicao.set(Number(id));
      this.carregando.set(true);
      this.profissionalService.buscarPorId(Number(id)).subscribe({
        next: (profissional) => {
          this.formulario.patchValue(profissional);
          this.carregando.set(false);
        },
        error: () => {
          this.erro.set('Profissional não encontrado.');
          this.carregando.set(false);
        },
      });
    }
  }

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
    const profissional: Profissional = { ...valores, nome: valores.nome.trim() };

    this.salvando.set(true);
    const id = this.idEmEdicao();
    const pedido =
      id === null
        ? this.profissionalService.cadastrar(profissional)
        : this.profissionalService.atualizar(id, profissional);

    pedido.subscribe({
      next: () => {
        this.notificacao.mostrar(
          id === null
            ? 'Profissional cadastrado com sucesso.'
            : 'Cadastro do profissional atualizado com sucesso.',
        );
        this.router.navigate(['/profissionais']);
      },
      error: () => {
        this.erro.set('Não foi possível salvar. Verifique os dados e se o back-end está rodando.');
        this.salvando.set(false);
      },
    });
  }
}
