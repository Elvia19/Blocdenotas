import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Nota } from '../../models/nota.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <aside class="sidebar">
      <!-- Logo y título -->
      <div class="sidebar-header">
        <div class="logo-area">
          <div class="logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <span class="logo-text">MisNotas</span>
        </div>
      </div>

      <!-- Botón Nueva Nota -->
      <div class="sidebar-new">
        <button class="btn-nueva-nota" (click)="onNuevaNota()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Nueva Nota
        </button>
      </div>

      <!-- Buscador -->
      <div class="sidebar-search">
        <div class="search-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Buscar notas..."
            [(ngModel)]="busqueda"
            (input)="filtrarNotas()"
          />
        </div>
      </div>

      <!-- Etiqueta de sección -->
      <div class="sidebar-section-label">
        <span>Todas las notas</span>
        <span class="nota-count">{{ notasFiltradas.length }}</span>
      </div>

      <!-- Lista de notas -->
      <nav class="nota-list">
        <div
          *ngIf="notasFiltradas.length === 0"
          class="nota-empty"
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          <p>Sin notas</p>
        </div>

        <div
          *ngFor="let nota of notasFiltradas"
          class="nota-item"
          [class.active]="notaSeleccionada?.id === nota.id"
          (click)="onSeleccionar(nota)"
        >
          <div class="nota-item-header">
            <span class="nota-item-titulo">{{ nota.titulo || 'Sin título' }}</span>
            <button
              class="btn-delete"
              (click)="onEliminar($event, nota)"
              title="Eliminar nota"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
              </svg>
            </button>
          </div>
          <p class="nota-item-preview">{{ getPreview(nota.contenido) }}</p>
          <span class="nota-item-fecha">{{ formatFecha(nota.fechaActualizacion) }}</span>
        </div>
      </nav>

      <!-- Footer del sidebar -->
      <div class="sidebar-footer">
        <div class="footer-info">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 8v4M12 16h.01"/>
          </svg>
          <span>Elvia Guit & Neftali Alegría</span>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 270px;
      min-width: 270px;
      height: 100vh;
      background: #1e1e2e;
      display: flex;
      flex-direction: column;
      border-right: 1px solid #2d2d3d;
      overflow: hidden;
    }

    /* Header */
    .sidebar-header {
      padding: 20px 16px 12px;
      border-bottom: 1px solid #2d2d3d;
    }
    .logo-area {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .logo-icon {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #f97316, #fb923c);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }
    .logo-text {
      font-size: 16px;
      font-weight: 700;
      color: #f1f5f9;
      font-family: 'Segoe UI', sans-serif;
      letter-spacing: 0.3px;
    }

    /* Nueva nota */
    .sidebar-new {
      padding: 14px 16px 10px;
    }
    .btn-nueva-nota {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px;
      background: #f97316;
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s, transform 0.1s;
      font-family: 'Segoe UI', sans-serif;
    }
    .btn-nueva-nota:hover { background: #ea6c05; }
    .btn-nueva-nota:active { transform: scale(0.97); }

    /* Búsqueda */
    .sidebar-search {
      padding: 8px 16px;
    }
    .search-box {
      display: flex;
      align-items: center;
      gap: 8px;
      background: #2d2d3d;
      border-radius: 8px;
      padding: 8px 12px;
    }
    .search-box svg { color: #64748b; flex-shrink: 0; }
    .search-box input {
      background: transparent;
      border: none;
      outline: none;
      color: #cbd5e1;
      font-size: 13px;
      width: 100%;
      font-family: 'Segoe UI', sans-serif;
    }
    .search-box input::placeholder { color: #475569; }

    /* Sección label */
    .sidebar-section-label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 16px 6px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #475569;
      font-family: 'Segoe UI', sans-serif;
    }
    .nota-count {
      background: #2d2d3d;
      color: #94a3b8;
      padding: 2px 7px;
      border-radius: 10px;
      font-size: 11px;
    }

    /* Lista */
    .nota-list {
      flex: 1;
      overflow-y: auto;
      padding: 4px 8px;
    }
    .nota-list::-webkit-scrollbar { width: 4px; }
    .nota-list::-webkit-scrollbar-track { background: transparent; }
    .nota-list::-webkit-scrollbar-thumb { background: #2d2d3d; border-radius: 4px; }

    .nota-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 40px 20px;
      color: #475569;
      font-size: 13px;
      font-family: 'Segoe UI', sans-serif;
    }

    .nota-item {
      padding: 12px 10px;
      border-radius: 10px;
      cursor: pointer;
      transition: background 0.12s;
      margin-bottom: 2px;
      border: 1px solid transparent;
    }
    .nota-item:hover { background: #2d2d3d; }
    .nota-item.active {
      background: #2d2d3d;
      border-color: #f97316;
    }

    .nota-item-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;
    }
    .nota-item-titulo {
      font-size: 13px;
      font-weight: 600;
      color: #e2e8f0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
      font-family: 'Segoe UI', sans-serif;
    }

    .btn-delete {
      background: transparent;
      border: none;
      cursor: pointer;
      color: #475569;
      padding: 4px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      opacity: 0;
      transition: opacity 0.15s, color 0.15s;
      flex-shrink: 0;
    }
    .nota-item:hover .btn-delete { opacity: 1; }
    .btn-delete:hover { color: #ef4444; background: rgba(239,68,68,0.1); }

    .nota-item-preview {
      font-size: 12px;
      color: #64748b;
      margin: 0 0 5px;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      line-height: 1.4;
      font-family: 'Segoe UI', sans-serif;
    }
    .nota-item-fecha {
      font-size: 11px;
      color: #475569;
      font-family: 'Segoe UI', sans-serif;
    }

    /* Footer */
    .sidebar-footer {
      padding: 12px 16px;
      border-top: 1px solid #2d2d3d;
    }
    .footer-info {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #475569;
      font-size: 11px;
      font-family: 'Segoe UI', sans-serif;
    }
  `]
})
export class SidebarComponent implements OnChanges {
  @Input() notas: Nota[] = [];
  @Input() notaSeleccionada: Nota | null = null;
  @Output() seleccionar = new EventEmitter<Nota>();
  @Output() nueva = new EventEmitter<void>();
  @Output() eliminar = new EventEmitter<Nota>();

  busqueda = '';
  notasFiltradas: Nota[] = [];

  ngOnChanges() {
    this.filtrarNotas();
  }

  filtrarNotas() {
    const q = this.busqueda.toLowerCase().trim();
    if (!q) {
      this.notasFiltradas = [...this.notas].sort(
        (a, b) => new Date(b.fechaActualizacion).getTime() - new Date(a.fechaActualizacion).getTime()
      );
    } else {
      this.notasFiltradas = this.notas.filter(n =>
        n.titulo.toLowerCase().includes(q) ||
        this.stripHtml(n.contenido).toLowerCase().includes(q)
      ).sort((a, b) => new Date(b.fechaActualizacion).getTime() - new Date(a.fechaActualizacion).getTime());
    }
  }

  onSeleccionar(nota: Nota) { this.seleccionar.emit(nota); }
  onNuevaNota() { this.nueva.emit(); }
  onEliminar(event: Event, nota: Nota) {
    event.stopPropagation();
    this.eliminar.emit(nota);
  }

  getPreview(html: string): string {
    return this.stripHtml(html).substring(0, 80) || 'Sin contenido...';
  }

  stripHtml(html: string): string {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return tmp.textContent || tmp.innerText || '';
  }

  formatFecha(iso: string): string {
    if (!iso) return '';
    const d = new Date(iso);
    const ahora = new Date();
    const diff = ahora.getTime() - d.getTime();
    const mins = Math.floor(diff / 60000);
    const horas = Math.floor(mins / 60);
    const dias = Math.floor(horas / 24);

    if (mins < 1) return 'Justo ahora';
    if (mins < 60) return `Hace ${mins} min`;
    if (horas < 24) return `Hace ${horas}h`;
    if (dias < 7) return `Hace ${dias} día${dias > 1 ? 's' : ''}`;
    return d.toLocaleDateString('es-GT', { day: '2-digit', month: 'short' });
  }
}
