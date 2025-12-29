import { Component, EventEmitter, inject, Output,Input} from '@angular/core';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.component.html',
  styleUrls: ['./new-task.component.css']
})
export class NewTaskComponent {
@Input({required:true}) userId !:string;
@Output() close = new EventEmitter<void>();
enteredTitle = '';
enteredSummary = '';
enteredDueDate = '';
private taskService = inject (TaskService);

onCancelOperation(){
  this.close.emit();
}
onAddNewTask(){
 this.taskService.addNewTask({
  title:this.enteredTitle,
  summary : this.enteredSummary,
  dueDate : this.enteredDueDate
 } , this.userId);
 this.close.emit();
}
}
