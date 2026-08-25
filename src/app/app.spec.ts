import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the navbar and initial tasks', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.navbar__logo')?.textContent).toContain('TaskManagerApp');
    expect(compiled.querySelectorAll('.tarea-card').length).toBe(2);
  });

  it('should add a new task when tareaCreada is emitted', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.agregarTarea({ nombre: 'Nueva tarea', descripcion: 'Descripción' });
    expect(app['tareas']().length).toBe(3);
  });

  it('should delete a task by id', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.eliminarTarea(1);
    expect(app['tareas']().some((tarea) => tarea.id === 1)).toBe(false);
  });
});
