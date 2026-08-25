import { Component, signal } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { NuevaTarea, TareaFormulario } from './components/tarea-formulario/tarea-formulario';
import { TareaLista } from './components/tarea-lista/tarea-lista';
import { Tarea } from './models/tarea';

@Component({
  imports: [Navbar, TareaFormulario, TareaLista],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('task-manager-app');

  protected readonly tareas = signal<Tarea[]>([
    { id: 1, nombre: 'Diseñar Navbar en Angular', descripcion: '', completada: false },
    { id: 2, nombre: 'Configurar @Input() y @Output()', descripcion: '', completada: false },
  ]);

  private siguienteId = 3;

  agregarTarea(nuevaTarea: NuevaTarea): void {
    this.tareas.update((tareas) => [
      ...tareas,
      { ...nuevaTarea, id: this.siguienteId++, completada: false },
    ]);
  }

  actualizarTarea(tareaActualizada: Tarea): void {
    this.tareas.update((tareas) =>
      tareas.map((tarea) => (tarea.id === tareaActualizada.id ? tareaActualizada : tarea)),
    );
  }

  eliminarTarea(id: number): void {
    this.tareas.update((tareas) => tareas.filter((tarea) => tarea.id !== id));
  }
}
