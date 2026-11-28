import { Component, computed, input } from '@angular/core';

// Etiqueta colorida de status, igual à do protótipo.

@Component({
  selector: 'app-status-badge',
  template: `
    <span [class]="'status status-' + cor()">
      <i></i>
      {{ texto() }}
    </span>
  `,
})
export class StatusBadge {
  readonly texto = input('');

  // computed = recalcula a cor sempre que o texto mudar
  protected readonly cor = computed(() => {
    const valor = this.texto();
    if (valor === 'Concluído' || valor === 'Ativo') return 'green';
    if (valor === 'Cancelado' || valor === 'Inativo') return 'red';
    if (valor === 'Pendente') return 'orange';
    return 'blue';
  });
}
