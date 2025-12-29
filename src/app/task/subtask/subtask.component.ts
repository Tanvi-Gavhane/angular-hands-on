import { Component,EventEmitter,inject,Input ,Output} from '@angular/core';
import { type Task } from './subtask.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-subtask',
  templateUrl: './subtask.component.html',
  styleUrls: ['./subtask.component.css']
})
export class SubtaskComponent {
  @Input ({required:true}) task !: Task ;
  private taskService = inject(TaskService);

  onCompleteTask() {
    this.taskService.completeTask(this.task.id);
  }

}
