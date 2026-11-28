import { Pipe, PipeTransform } from '@angular/core';

// Formata o CPF só na hora de mostrar.
// Uso: {{ paciente.cpf | cpf }}   "12345678910" vira "123.456.789-10"
@Pipe({
  name: 'cpf',
})
export class CpfPipe implements PipeTransform {
  transform(valor: string | null | undefined): string {
    const numeros = (valor ?? '').replace(/\D/g, '');
    if (numeros.length !== 11) {
      return valor ?? '';
    }
    return numeros.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
}
