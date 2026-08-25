import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface NuevaTarea {
  nombre: string;
  descripcion: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-tarea-formulario',
  styleUrl: './tarea-formulario.css',
  templateUrl: './tarea-formulario.html',
})
export class TareaFormulario {
  nombre = '';
  descripcion = '';

  @Output() tareaCreada = new EventEmitter<NuevaTarea>();

  agregarTarea(): void {
    const nombre = this.nombre.trim();
    if (!nombre) {
      return;
    }

    this.tareaCreada.emit({ nombre, descripcion: this.descripcion.trim() });

    this.nombre = '';
    this.descripcion = '';
  }
}
