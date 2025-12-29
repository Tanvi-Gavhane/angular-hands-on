import { NgModule } from "@angular/core";
import { TaskComponent } from "./task.component";
import { SubtaskComponent } from "./subtask/subtask.component";
import { NewTaskComponent } from "./new-task/new-task.component";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@NgModule({
    declarations : [ TaskComponent,
        SubtaskComponent,
        NewTaskComponent,],
        imports : [FormsModule,CommonModule],
        exports : [TaskComponent]
})
export class TaskModule{

}