import { ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { LinkRequest, LinkRequestDecision, LinkRequestsService, LinkRequestState } from './link-requests.service';

type RequestFilter = 'pending' | 'all' | 'resolved';

@Component({
  selector: 'app-link-requests', standalone: true,
  providers: [LinkRequestsService],
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: './link-requests.component.html',
  styleUrl: './link-requests.component.css'
})
export class LinkRequestsComponent implements OnInit, OnDestroy {
  @ViewChild('reviewDialog') private dialog?: ElementRef<HTMLDialogElement>;
  private readonly detector = inject(ChangeDetectorRef);
  readonly service = inject(LinkRequestsService);
  readonly loadState = signal<'loading' | 'ready' | 'error'>('loading');
  readonly filter = signal<RequestFilter>('pending');
  readonly selected = signal<LinkRequest | null>(null);
  readonly observation = new FormControl('', { nonNullable: true, validators: [Validators.maxLength(1000)] });
  readonly decisionError = signal('');
  readonly feedback = signal('');
  readonly saving = signal(false);
  readonly pending = computed(() => this.service.requests().filter(item => item.status === 'Radicada').length);
  readonly resolved = computed(() => this.service.requests().length - this.pending());
  readonly visible = computed(() => this.service.requests().filter(item => this.filter() === 'all'
    || (this.filter() === 'pending' ? item.status === 'Radicada' : item.status !== 'Radicada')));
  private returnFocus?: HTMLButtonElement;
  private previousOverflow = '';
  private scrollLocked = false;

  ngOnInit(): void { void this.load(); }

  async load(): Promise<void> {
    this.loadState.set('loading');
    try { await this.service.load(); this.loadState.set('ready'); }
    catch { this.loadState.set('error'); }
  }

  isResolved(state: LinkRequestState): boolean { return state !== 'Radicada'; }
  stateClass(state: LinkRequestState): string { return this.isResolved(state) ? 'resolved' : 'pending'; }
  initials(name: string): string { return name.split(/\s+/).slice(0, 2).map(word => word[0]).join(''); }
  roleLabel(role: string): string { return role === 'docente' ? 'Docente' : role === 'estudiante' ? 'Estudiante' : role; }

  open(item: LinkRequest, trigger: HTMLButtonElement): void {
    this.feedback.set('');
    this.selected.set(item);
    this.observation.reset();
    this.decisionError.set('');
    this.returnFocus = trigger;
    this.detector.detectChanges();
    this.dialog?.nativeElement.showModal();
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.scrollLocked = true;
  }
  close(): void { this.dialog?.nativeElement.close(); }
  async decide(state: LinkRequestDecision): Promise<void> {
    const item = this.selected();
    if (!item || this.saving() || this.isResolved(item.status)) return;
    const reason = this.observation.value.trim();
    // The backend requires an observation for every decision.
    if (this.observation.invalid || !reason) {
      this.decisionError.set(this.observation.hasError('maxlength')
        ? 'La observación no puede superar los 1000 caracteres.' : 'Escribe una observación para registrar la decisión.');
      document.getElementById('link-observation')?.focus();
      return;
    }
    this.saving.set(true);
    try {
      await this.service.changeState(item.id, state, reason);
      this.feedback.set(state === 'Aprobada'
        ? `Vinculación de ${item.user_name} con ${item.imported_name} aprobada: las cuentas quedaron fusionadas.`
        : `Vinculación de ${item.user_name} con ${item.imported_name} rechazada.`);
      this.close();
    } catch (error: unknown) {
      this.decisionError.set(error instanceof HttpErrorResponse && (error.status === 400 || error.status === 409)
        ? 'La cuenta ya fue reclamada o la solicitud cambió de estado. Recarga la lista.'
        : 'No se pudo guardar la decisión. Inténtalo de nuevo.');
    } finally {
      this.saving.set(false);
    }
  }
  afterClose(): void {
    this.releaseScroll();
    this.selected.set(null);
    if (this.returnFocus?.isConnected) this.returnFocus.focus({ preventScroll: true });
    else document.getElementById('admin-screen-title')?.focus({ preventScroll: true });
  }
  dismissBackdrop(event: MouseEvent): void {
    const dialog = this.dialog?.nativeElement;
    if (!dialog || event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) this.close();
  }
  private releaseScroll(): void {
    if (this.scrollLocked) document.body.style.overflow = this.previousOverflow;
    this.scrollLocked = false;
  }
  ngOnDestroy(): void { this.close(); this.releaseScroll(); }
}
