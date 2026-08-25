import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../models/tarea';
import { TareaCard } from '../tarea-card/tarea-card';

@Component({
  imports: [TareaCard],
  selector: 'app-tarea-lista',
  styleUrl: './tarea-lista.css',
  templateUrl: './tarea-lista.html',
})
export class TareaLista {
  @Input() tareas: Tarea[] = [];

  @Output() actualizarTarea = new EventEmitter<Tarea>();
  @Output() eliminarTarea = new EventEmitter<number>();

  trackByTareaId(index: number, tarea: Tarea): number {
    return tarea.id;
  }
}
