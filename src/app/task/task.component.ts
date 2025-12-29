import { Component, signal, Input } from '@angular/core';
import { NewTaskData } from './subtask/subtask.model';
import { TaskService } from './task.service';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css'],
})
export class TaskComponent {
  @Input({ required: true }) userId!: string;
  @Input() name?: string;
  isAddingNewTask = false;

  constructor (private taskService : TaskService) {}  
  

  get selectedUserTasks() {
    return this.taskService.getUserTasks(this.userId);
  }

  onAddingNewTask(){
    this.isAddingNewTask = true;
  }

  onCloseOperation() {
    this.isAddingNewTask = false;
  }

  onSubmitNewTask(newTaskData : NewTaskData){
    this.taskService.addNewTask(newTaskData,this.userId);
    this.isAddingNewTask = false;
  }
}
