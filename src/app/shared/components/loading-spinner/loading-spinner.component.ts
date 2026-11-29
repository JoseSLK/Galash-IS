import { ChangeDetectionStrategy, Component } from '@angular/core';

// Indicador de carga compartido: un círculo girando centrado en su contenedor.
@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="loader" role="status"><span class="loader-ring" aria-hidden="true"></span><span class="visually-hidden">Cargando…</span></div>`,
  styles: `
    :host { display: block; }
    .loader { display: grid; place-items: center; width: 100%; min-height: 96px; padding: 28px 0; box-sizing: border-box; }
    .loader-ring { width: 46px; height: 46px; box-sizing: border-box; border: 4px solid color-mix(in srgb, var(--galash-accent) 22%, transparent); border-top-color: var(--galash-accent); border-radius: 50%; animation: galash-loader-spin .8s linear infinite; }
    .visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
    @keyframes galash-loader-spin { to { transform: rotate(1turn); } }
  `
})
export class LoadingSpinnerComponent {}
