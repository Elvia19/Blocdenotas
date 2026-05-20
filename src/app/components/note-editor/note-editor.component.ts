import {
  Component, EventEmitter, Input, Output,
  OnChanges, SimpleChanges, ViewEncapsulation
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import { Nota } from '../../models/nota.model';

@Component({
  selector: 'app-note-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, QuillModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <!-- Estado vacío (sin nota seleccionada) -->
    <div *ngIf="!nota" class="editor-empty">
      <div class="empty-illustration">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" opacity="0.2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
      </div>
      <h3>Selecciona una nota</h3>
      <p>Elige una nota del panel lateral o crea una nueva para comenzar a escribir.</p>
      <button class="btn-crear-empty" (click)="nueva.emit()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        Crear nueva nota
      </button>
    </div>

    <!-- Editor principal -->
    <div *ngIf="nota" class="editor-wrapper">
      <quill-editor
        [ngModel]="contenido"
        (ngModelChange)="onContenidoChange($event)"
        [modules]="quillModules"
        [formats]="quillFormats"
        placeholder="Escribe el contenido de tu nota aquí..."
        class="quill-editor-full"
      ></quill-editor>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      overflow: hidden;
    }

    /* Estado vacío */
    .editor-empty {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      color: #94a3b8;
      text-align: center;
      padding: 40px;
    }
    .editor-empty h3 {
      font-size: 18px;
      font-weight: 600;
      color: #64748b;
      margin: 0;
      font-family: 'Segoe UI', sans-serif;
    }
    .editor-empty p {
      font-size: 14px;
      color: #94a3b8;
      margin: 0;
      max-width: 280px;
      line-height: 1.5;
      font-family: 'Segoe UI', sans-serif;
    }
    .btn-crear-empty {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
      padding: 10px 22px;
      background: #f97316;
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s;
      font-family: 'Segoe UI', sans-serif;
    }
    .btn-crear-empty:hover { background: #ea6c05; }

    /* Editor wrapper */
    .editor-wrapper {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
      overflow: hidden;
    }

    /* Quill editor */
    .quill-editor-full {
      display: flex;
      flex-direction: column;
      flex: 1;
      height: 100%;
    }

    /* Override Quill toolbar */
    .quill-editor-full .ql-toolbar {
      border: none !important;
      border-bottom: 1px solid #f1f5f9 !important;
      background: white;
      padding: 10px 16px !important;
      flex-shrink: 0;
    }
    .quill-editor-full .ql-toolbar .ql-stroke { stroke: #64748b; }
    .quill-editor-full .ql-toolbar .ql-fill { fill: #64748b; }
    .quill-editor-full .ql-toolbar button:hover .ql-stroke,
    .quill-editor-full .ql-toolbar .ql-active .ql-stroke { stroke: #f97316 !important; }
    .quill-editor-full .ql-toolbar button:hover .ql-fill,
    .quill-editor-full .ql-toolbar .ql-active .ql-fill { fill: #f97316 !important; }
    .quill-editor-full .ql-toolbar button:hover,
    .quill-editor-full .ql-toolbar button.ql-active { color: #f97316 !important; }
    .quill-editor-full .ql-toolbar .ql-picker-label:hover,
    .quill-editor-full .ql-toolbar .ql-picker-label.ql-active { color: #f97316 !important; }
    .quill-editor-full .ql-toolbar .ql-picker-label:hover .ql-stroke { stroke: #f97316 !important; }

    /* Override Quill container */
    .quill-editor-full .ql-container {
      border: none !important;
      flex: 1;
      font-family: 'Segoe UI', Georgia, serif !important;
      font-size: 15px !important;
      overflow-y: auto;
    }
    .quill-editor-full .ql-editor {
      padding: 24px 32px !important;
      min-height: 400px;
      line-height: 1.7 !important;
      color: #1e293b;
    }
    .quill-editor-full .ql-editor p { margin-bottom: 8px; }
    .quill-editor-full .ql-editor.ql-blank::before {
      color: #cbd5e1 !important;
      font-style: normal !important;
      font-family: 'Segoe UI', sans-serif;
    }

    /* Quill picker dropdown */
    .ql-toolbar .ql-picker-options { border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
    .ql-snow .ql-picker.ql-expanded .ql-picker-options { border-color: #e2e8f0; }
  `]
})
export class NoteEditorComponent implements OnChanges {
  @Input() nota: Nota | null = null;
  @Output() contenidoChange = new EventEmitter<string>();
  @Output() nueva = new EventEmitter<void>();

  contenido = '';

  quillModules = {
    toolbar: [
      [{ 'font': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'align': [] }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'indent': '-1' }, { 'indent': '+1' }],
      ['link', 'blockquote', 'code-block'],
      ['clean']
    ]
  };

  quillFormats = [
    'font', 'size', 'bold', 'italic', 'underline', 'strike',
    'color', 'background', 'align', 'list', 'bullet', 'ordered',
    'indent', 'link', 'blockquote', 'code-block'
  ];

  ngOnChanges(changes: SimpleChanges) {
    if (changes['nota'] && this.nota) {
      this.contenido = this.nota.contenido || '';
    }
    if (changes['nota'] && !this.nota) {
      this.contenido = '';
    }
  }

  onContenidoChange(value: string) {
    this.contenido = value;
    this.contenidoChange.emit(value);
  }
}
