import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tarefa } from '../../models/tarefa';
import { TarefaService } from '../../services/tarefa.service';

@Component({
  selector: 'app-tarefas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarefas.component.html'
})
export class TarefasComponent {
  titulo = '';
  tarefas: Tarefa[] = [];

  constructor(private tarefaService: TarefaService) {
    this.carregarTarefas();
  }

  carregarTarefas() {
    this.tarefaService.getTarefas().subscribe((data: Tarefa[]) => {
      this.tarefas = data;
    });
  }

  adicionarTarefa() {
    if (!this.titulo.trim()) return;

    const nova = { titulo: this.titulo, concluida: false };

    this.tarefaService.addTarefa(nova).subscribe(() => {
      this.titulo = '';
      this.carregarTarefas();
    });
  }

  deletarTarefa(id: number | undefined) {
    if (!id) return;
    this.tarefaService.deleteTarefa(id).subscribe(() => {
      this.carregarTarefas();
    });
  }
}

