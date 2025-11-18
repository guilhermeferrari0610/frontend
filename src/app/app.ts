import { Component } from '@angular/core';
import { TarefasComponent } from './components/tarefas/tarefas';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TarefasComponent],
  templateUrl: './app.html'
})
export class App {}
