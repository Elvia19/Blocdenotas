import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { NoteEditorComponent } from './components/note-editor/note-editor.component';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { NotasService } from './services/notas.service';
import { Nota } from './models/nota.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SidebarComponent,
    ToolbarComponent,
    NoteEditorComponent,
    SpinnerComponent,
    ConfirmDialogComponent
  ],
  template: `
    <!-- Spinner de carga global -->
    <app-spinner *ngIf="cargando"></app-spinner>

    <!-- Diálogo de confirmación para eliminar -->
    <app-confirm-dialog
      *ngIf="mostrarConfirmacion"
      (confirmar)="confirmarEliminar()"
      (cancelar)="cancelarEliminar()"
    ></app-confirm-dialog>

    <!-- Toast de notificación -->
    <div class="toast" [class.toast-visible]="toast.visible" [class.toast-error]="toast.error">
      <svg *ngIf="!toast.error" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
      <svg *ngIf="toast.error" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M15 9l-6 6M9 9l6 6"/>
      </svg>
      {{ toast.mensaje }}
    </div>

    <!-- Layout principal -->
    <div class="app-layout">
      <!-- Sidebar -->
      <app-sidebar
        [notas]="notas"
        [notaSeleccionada]="notaActual"
        (seleccionar)="seleccionarNota($event)"
        (nueva)="crearNota()"
        (eliminar)="pedirConfirmacionEliminar($event)"
      ></app-sidebar>

      <!-- Área principal -->
      <main class="main-content">
        <!-- Toolbar con título -->
        <app-toolbar
          [nota]="notaActual"
          [guardado]="guardado"
          [guardando]="guardando"
          (guardar)="guardarNota()"
          (eliminar)="pedirConfirmacionEliminar(notaActual!)"
          (tituloChange)="onTituloChange($event)"
        ></app-toolbar>

        <!-- Editor de contenido -->
        <app-note-editor
          [nota]="notaActual"
          (contenidoChange)="onContenidoChange($event)"
          (nueva)="crearNota()"
        ></app-note-editor>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      overflow: hidden;
    }

    .app-layout {
      display: flex;
      height: 100vh;
      overflow: hidden;
    }

    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
      background: white;
      overflow: hidden;
    }

    /* Toast */
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      background: #1e293b;
      color: white;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 500;
      font-family: 'Segoe UI', sans-serif;
      z-index: 9998;
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.25s, transform 0.25s;
      pointer-events: none;
      box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    }
    .toast.toast-visible {
      opacity: 1;
      transform: translateY(0);
    }
    .toast.toast-error {
      background: #ef4444;
    }
  `]
})
export class AppComponent implements OnInit {
  private notasService = inject(NotasService);

  notas: Nota[] = [];
  notaActual: Nota | null = null;
  cargando = false;
  guardando = false;
  guardado = true;
  mostrarConfirmacion = false;
  notaParaEliminar: Nota | null = null;

  // Cambios pendientes en edición
  private tituloEditado = '';
  private contenidoEditado = '';

  toast = { visible: false, mensaje: '', error: false };
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit() {
    this.cargarNotas();
  }

  cargarNotas() {
    this.cargando = true;
    this.notasService.getNotas().subscribe({
      next: (notas) => {
        this.notas = notas;
        this.cargando = false;
      },
      error: (err) => {
        this.cargando = false;
        this.mostrarToast('Error al cargar notas: ' + err.message, true);
      }
    });
  }

  seleccionarNota(nota: Nota) {
    // Si hay cambios sin guardar, guardamos antes de cambiar
    if (!this.guardado && this.notaActual) {
      this.guardarNota(true);
    }
    this.notaActual = nota;
    this.tituloEditado = nota.titulo;
    this.contenidoEditado = nota.contenido;
    this.guardado = true;
  }

  crearNota() {
    this.cargando = true;
    this.notasService.crearNota({
      titulo: 'Nueva nota',
      contenido: '',
      fechaCreacion: new Date().toISOString(),
      fechaActualizacion: new Date().toISOString()
    }).subscribe({
      next: (nota) => {
        this.notas = [nota, ...this.notas];
        this.notaActual = nota;
        this.tituloEditado = nota.titulo;
        this.contenidoEditado = nota.contenido;
        this.guardado = true;
        this.cargando = false;
        this.mostrarToast('Nota creada');
      },
      error: (err) => {
        this.cargando = false;
        this.mostrarToast('Error al crear nota: ' + err.message, true);
      }
    });
  }

  onTituloChange(titulo: string) {
    this.tituloEditado = titulo;
    if (this.notaActual) {
      this.notaActual = { ...this.notaActual, titulo };
    }
    this.guardado = false;
  }

  onContenidoChange(contenido: string) {
    this.contenidoEditado = contenido;
    this.guardado = false;
  }

  guardarNota(silencioso = false) {
    if (!this.notaActual) return;
    this.guardando = true;

    this.notasService.actualizarNota(this.notaActual.id, {
      titulo: this.tituloEditado || this.notaActual.titulo,
      contenido: this.contenidoEditado
    }).subscribe({
      next: (notaActualizada) => {
        const idx = this.notas.findIndex(n => n.id === notaActualizada.id);
        if (idx !== -1) {
          this.notas[idx] = {
            ...this.notas[idx],
            titulo: this.tituloEditado || this.notaActual!.titulo,
            contenido: this.contenidoEditado,
            fechaActualizacion: notaActualizada.fechaActualizacion
          };
          this.notas = [...this.notas];
        }
        this.notaActual = {
          ...this.notaActual!,
          titulo: this.tituloEditado || this.notaActual!.titulo,
          contenido: this.contenidoEditado,
          fechaActualizacion: notaActualizada.fechaActualizacion
        };
        this.guardando = false;
        this.guardado = true;
        if (!silencioso) this.mostrarToast('Nota guardada correctamente');
      },
      error: (err) => {
        this.guardando = false;
        this.mostrarToast('Error al guardar: ' + err.message, true);
      }
    });
  }

  pedirConfirmacionEliminar(nota: Nota) {
    this.notaParaEliminar = nota;
    this.mostrarConfirmacion = true;
  }

  confirmarEliminar() {
    if (!this.notaParaEliminar) return;
    this.mostrarConfirmacion = false;
    this.cargando = true;

    this.notasService.eliminarNota(this.notaParaEliminar.id).subscribe({
      next: () => {
        this.notas = this.notas.filter(n => n.id !== this.notaParaEliminar!.id);
        if (this.notaActual?.id === this.notaParaEliminar!.id) {
          this.notaActual = this.notas[0] || null;
        }
        this.notaParaEliminar = null;
        this.cargando = false;
        this.guardado = true;
        this.mostrarToast('Nota eliminada');
      },
      error: (err) => {
        this.cargando = false;
        this.notaParaEliminar = null;
        this.mostrarToast('Error al eliminar: ' + err.message, true);
      }
    });
  }

  cancelarEliminar() {
    this.mostrarConfirmacion = false;
    this.notaParaEliminar = null;
  }

  mostrarToast(mensaje: string, error = false) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toast = { visible: true, mensaje, error };
    this.toastTimer = setTimeout(() => {
      this.toast = { ...this.toast, visible: false };
    }, 3000);
  }
}
