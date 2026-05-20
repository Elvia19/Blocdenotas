import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dialog-overlay" (click)="onCancelar()">
      <div class="dialog-box" (click)="$event.stopPropagation()">
        <div class="dialog-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
          </svg>
        </div>
        <h3 class="dialog-title">Eliminar nota</h3>
        <p class="dialog-msg">¿Estás seguro de que deseas eliminar esta nota? Esta acción no se puede deshacer.</p>
        <div class="dialog-actions">
          <button class="btn-cancelar" (click)="onCancelar()">Cancelar</button>
          <button class="btn-eliminar" (click)="onConfirmar()">Sí, eliminar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dialog-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15,23,42,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      animation: fadeIn 0.15s ease;
    }
    .dialog-box {
      background: white;
      border-radius: 16px;
      padding: 32px;
      max-width: 380px;
      width: 90%;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
      animation: slideUp 0.2s ease;
      text-align: center;
    }
    .dialog-icon {
      width: 56px;
      height: 56px;
      background: #fef2f2;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 16px;
      color: #ef4444;
    }
    .dialog-title {
      font-size: 18px;
      font-weight: 700;
      color: #0f172a;
      margin: 0 0 8px;
      font-family: 'Segoe UI', sans-serif;
    }
    .dialog-msg {
      font-size: 14px;
      color: #64748b;
      line-height: 1.5;
      margin: 0 0 24px;
      font-family: 'Segoe UI', sans-serif;
    }
    .dialog-actions {
      display: flex;
      gap: 12px;
      justify-content: center;
    }
    .btn-cancelar {
      padding: 10px 24px;
      border-radius: 8px;
      border: 1.5px solid #e2e8f0;
      background: white;
      color: #475569;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
      font-family: 'Segoe UI', sans-serif;
    }
    .btn-cancelar:hover { background: #f8fafc; }
    .btn-eliminar {
      padding: 10px 24px;
      border-radius: 8px;
      border: none;
      background: #ef4444;
      color: white;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s;
      font-family: 'Segoe UI', sans-serif;
    }
    .btn-eliminar:hover { background: #dc2626; }
    @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
    @keyframes slideUp { from { transform: translateY(20px); opacity:0 } to { transform: translateY(0); opacity:1 } }
  `]
})
export class ConfirmDialogComponent {
  @Input() visible = false;
  @Output() confirmar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  onConfirmar() { this.confirmar.emit(); }
  onCancelar() { this.cancelar.emit(); }
}
