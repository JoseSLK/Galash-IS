import { Injectable, inject, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';

// Only the states the contract allows for a link request.
export type LinkRequestState = 'Radicada' | 'Aprobada' | 'Rechazada';
export type LinkRequestDecision = 'Aprobada' | 'Rechazada';

export interface LinkRequest {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  imported_id: string;
  imported_name: string;
  imported_role: string;
  institutional_email: string;
  status: LinkRequestState;
  observation?: string;
  created_at: string;
}

@Injectable()
export class LinkRequestsService {
  private readonly api = inject(ApiService);
  private readonly state = signal<readonly LinkRequest[]>([]);
  readonly requests = this.state.asReadonly();

  async load(): Promise<void> {
    this.state.set([]);
    const items = (await this.api.get<{ requests: LinkRequest[] | null }>('/admin/link-requests')).requests ?? [];
    this.state.set(items);
  }

  async changeState(id: string, estado: LinkRequestDecision, observacion: string): Promise<void> {
    const updated = await this.api.patch<LinkRequest, { estado: LinkRequestDecision; observacion: string }>(
      `/admin/link-requests/${encodeURIComponent(id)}/status`, { estado, observacion });
    this.state.update(items => items.map(item => item.id === id ? updated : item));
  }
}
