import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Nota } from '../../models/nota.model';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <header class="toolbar">
      <!-- Título editable -->
      <div class="toolbar-title-area">
        <input
          class="nota-titulo-input"
          type="text"
          [value]="nota?.titulo || ''"
          (input)="onTituloChange($event)"
          placeholder="Título de la nota..."
          [disabled]="!nota"
        />
      </div>

      <!-- Acciones de la barra -->
      <div class="toolbar-actions">
        <!-- Estado guardado -->
        <div class="save-status" [class.guardado]="guardado" [class.no-guardado]="!guardado && nota">
          <svg *ngIf="guardado" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
          <svg *ngIf="!guardado && nota" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 8v4M12 16h.01"/>
          </svg>
          <span *ngIf="guardado">Guardado</span>
          <span *ngIf="!guardado && nota">Sin guardar</span>
        </div>

        <!-- Botón guardar -->
        <button
          class="btn-guardar"
          (click)="onGuardar()"
          [disabled]="!nota || guardando"
          [class.loading]="guardando"
        >
          <svg *ngIf="!guardando" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
            <polyline points="17 21 17 13 7 13 7 21"/>
            <polyline points="7 3 7 8 15 8"/>
          </svg>
          <svg *ngIf="guardando" class="spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
          {{ guardando ? 'Guardando...' : 'Guardar' }}
        </button>

        <!-- Botón eliminar -->
        <button
          class="btn-eliminar-toolbar"
          (click)="onEliminar()"
          [disabled]="!nota"
          title="Eliminar nota"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
          </svg>
        </button>
      </div>
    </header>

    <!-- Metadata de la nota -->
    <div class="nota-meta" *ngIf="nota">
      <span class="meta-item">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        Creada: {{ formatFecha(nota.fechaCreacion) }}
      </span>
      <span class="meta-sep">•</span>
      <span class="meta-item">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        Actualizada: {{ formatFecha(nota.fechaActualizacion) }}
      </span>
    </div>
  `,
  styles: [`
    .toolbar {
      display: flex;
      align-items: center;
      padding: 0 20px;
      height: 60px;
      background: white;
      border-bottom: 1px solid #f1f5f9;
      gap: 16px;
      flex-shrink: 0;
    }

    .toolbar-title-area {
      flex: 1;
      min-width: 0;
    }

    .nota-titulo-input {
      width: 100%;
      border: none;
      outline: none;
      font-size: 18px;
      font-weight: 700;
      color: #0f172a;
      font-family: 'Segoe UI', sans-serif;
      background: transparent;
    }
    .nota-titulo-input::placeholder { color: #cbd5e1; font-weight: 400; }
    .nota-titulo-input:disabled { cursor: default; }

    .toolbar-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .save-status {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      font-family: 'Segoe UI', sans-serif;
      padding: 5px 10px;
      border-radius: 6px;
    }
    .save-status.guardado { color: #16a34a; background: #f0fdf4; }
    .save-status.no-guardado { color: #d97706; background: #fffbeb; }

    .btn-guardar {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 8px 18px;
      background: #f97316;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s;
      font-family: 'Segoe UI', sans-serif;
    }
    .btn-guardar:hover:not(:disabled) { background: #ea6c05; }
    .btn-guardar:disabled { opacity: 0.5; cursor: default; }

    .btn-eliminar-toolbar {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      background: #fef2f2;
      color: #ef4444;
      border: 1.5px solid #fecaca;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s;
    }
    .btn-eliminar-toolbar:hover:not(:disabled) { background: #ef4444; color: white; }
    .btn-eliminar-toolbar:disabled { opacity: 0.4; cursor: default; }

    .spin { animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .nota-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 20px;
      background: #fafafa;
      border-bottom: 1px solid #f1f5f9;
      flex-shrink: 0;
    }
    .meta-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      color: #94a3b8;
      font-family: 'Segoe UI', sans-serif;
    }
    .meta-sep { color: #cbd5e1; font-size: 12px; }
  `]
})
export class ToolbarComponent implements OnChanges {
  @Input() nota: Nota | null = null;
  @Input() guardado = true;
  @Input() guardando = false;
  @Output() guardar = new EventEmitter<void>();
  @Output() eliminar = new EventEmitter<void>();
  @Output() tituloChange = new EventEmitter<string>();

  ngOnChanges(changes: SimpleChanges) {}

  onGuardar() { this.guardar.emit(); }
  onEliminar() { this.eliminar.emit(); }
  onTituloChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.tituloChange.emit(input.value);
  }

  formatFecha(iso: string): string {
    if (!iso) return '';
    return new Date(iso).toLocaleString('es-GT', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }
}
