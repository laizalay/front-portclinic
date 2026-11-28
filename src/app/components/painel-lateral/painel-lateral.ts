import { Component, input, output } from '@angular/core';
import { Icone } from '../icone/icone';

// Painel que desliza da direita (o "drawer" do protótipo).
// Quem usa decide o conteúdo, que entra no lugar do <ng-content /> do HTML.
// Uso:
//   <app-painel-lateral titulo="Detalhes" subtitulo="..." (fechar)="fecharDetalhes()">
//     ...conteúdo...
//   </app-painel-lateral>
@Component({
  imports: [Icone],
  selector: 'app-painel-lateral',
  styleUrl: './painel-lateral.css',
  templateUrl: './painel-lateral.html',
})
export class PainelLateral {
  readonly titulo = input('');
  readonly subtitulo = input('');
  readonly largo = input(false); // true = painel mais largo

  // output() = um "aviso" que o componente manda para quem o usa
  readonly fechar = output<void>();
}
