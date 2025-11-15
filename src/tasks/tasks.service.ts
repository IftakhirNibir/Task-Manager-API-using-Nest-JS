import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';

export interface Task{
    id: number,
    title: string,
    description: string
}

@Injectable()
export class TasksService {
    private tasks: Task[] = [];

    getAllTasks(){
        return this.tasks;
    }

    createTask(createTaskDto : CreateTaskDto){
        const task = {id:Date.now(), ...createTaskDto};
        this.tasks.push(task);
        return task;
    }
}
