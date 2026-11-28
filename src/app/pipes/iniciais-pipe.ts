import { Pipe, PipeTransform } from '@angular/core';

// Pega as iniciais de um nome, para as "bolinhas" de avatar do protótipo.
// Uso: {{ paciente.nome | iniciais }}
//   "Ana Beatriz Souza"      vira "AB"
//   "Dra. Mariana Oliveira"  vira "MO"  (ignora Dr. e Dra.)
@Pipe({
  name: 'iniciais',
})
export class IniciaisPipe implements PipeTransform {
  transform(nome: string | null | undefined): string {
    return (nome ?? '')
      .replace(/^(Dra?\.)\s*/, '')
      .split(' ')
      .filter((parte) => parte.length > 0)
      .slice(0, 2)
      .map((parte) => parte[0].toUpperCase())
      .join('');
  }
}
