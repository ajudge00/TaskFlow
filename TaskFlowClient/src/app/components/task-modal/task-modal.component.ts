// src/app/components/task-modal/task-modal.component.ts
import {
    Component,
    EventEmitter,
    Input,
    OnChanges,
    Output,
    SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Task, TaskStatus, TaskService } from '../../services/task.service';

@Component({
    selector: 'app-task-modal',
    templateUrl: './task-modal.component.html',
    styleUrls: ['./task-modal.component.scss'],
})
export class TaskModalComponent implements OnChanges {
    @Input() task?: Task;
    @Input() isVisible: boolean = false;
    @Output() close = new EventEmitter<void>();
    @Output() save = new EventEmitter<Task>();

    taskForm: FormGroup;
    statusOptions = Object.values(TaskStatus);

    constructor(private fb: FormBuilder) {
        this.taskForm = this.fb.group({
            title: ['', Validators.required],
            description: [''],
            status: [TaskStatus.TODO, Validators.required],
            dueDate: [''],
        });
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['isVisible'] && this.isVisible) {
            this.resetForm();
        }

        if (changes['task'] && this.task) {
            this.populateForm(this.task);
        }
    }

    private resetForm(): void {
        this.taskForm.reset({
            title: '',
            description: '',
            status: TaskStatus.TODO,
            dueDate: '',
        });
    }

    private populateForm(task: Task): void {
        this.taskForm.patchValue({
            title: task.title,
            description: task.description || '',
            status: task.status,
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().split('T')[0]
                : '',
        });
    }

    onClose(): void {
        this.close.emit();
    }

    onSubmit(): void {
        if (this.taskForm.valid) {
            const formValue = this.taskForm.value;
            const taskData: Task = {
                title: formValue.title,
                description: formValue.description,
                status: formValue.status,
                dueDate: formValue.dueDate
                    ? new Date(formValue.dueDate)
                    : undefined,
            };

            this.save.emit(taskData);
        }
    }

    get isEditMode(): boolean {
        return !!this.task;
    }
}
