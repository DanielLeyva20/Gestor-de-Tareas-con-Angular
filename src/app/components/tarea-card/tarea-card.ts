import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tarea } from '../../models/tarea';

@Component({
  imports: [FormsModule],
  selector: 'app-tarea-card',
  styleUrl: './tarea-card.css',
  templateUrl: './tarea-card.html',
})
export class TareaCard {
  @Input({ required: true }) tarea!: Tarea;

  @Output() actualizar = new EventEmitter<Tarea>();
  @Output() eliminar = new EventEmitter<number>();

  editando = false;
  nombreEditado = '';
  descripcionEditada = '';

  iniciarEdicion(): void {
    this.nombreEditado = this.tarea.nombre;
    this.descripcionEditada = this.tarea.descripcion;
    this.editando = true;
  }

  guardarEdicion(): void {
    const nombre = this.nombreEditado.trim();
    if (!nombre) {
      return;
    }

    this.actualizar.emit({
      ...this.tarea,
      nombre,
      descripcion: this.descripcionEditada.trim(),
    });
    this.editando = false;
  }

  cancelarEdicion(): void {
    this.editando = false;
  }

  toggleCompletada(): void {
    this.actualizar.emit({ ...this.tarea, completada: !this.tarea.completada });
  }

  eliminarTarea(): void {
    this.eliminar.emit(this.tarea.id);
  }
}
