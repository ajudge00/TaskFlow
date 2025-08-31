import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../services/auth.service';
import { Task, TaskService, TaskStatus } from '../../services/task.service';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
    currentUser: User | null = null;
    tasks: Task[] = [];
    isLoading: boolean = false;
    errorMessage: string = '';

    isTaskModalVisible: boolean = false;
    isDeleteModalVisible: boolean = false;

    selectedTask: Task | undefined = undefined;
    taskToDelete: Task | null = null;

    constructor(
        private authService: AuthService,
        private taskService: TaskService
    ) {}

    ngOnInit(): void {
        this.authService.getCurrentUser().subscribe((user) => {
            this.currentUser = user;
        });

        this.currentUser = this.authService.getCurrentUserValue();
        this.loadTasks();
    }

    loadTasks(): void {
        this.isLoading = true;
        this.taskService.getAllTasks().subscribe({
            next: (tasks) => {
                this.tasks = tasks;
                this.isLoading = false;
            },
            error: (err) => {
                this.errorMessage = 'Failed to load tasks. Please try again.';
                this.isLoading = false;
                console.error('Error loading tasks:', err);
            },
        });
    }

    openCreateModal(): void {
        this.selectedTask = undefined;
        this.isTaskModalVisible = true;
    }

    openEditModal(task: Task): void {
        this.selectedTask = task;
        this.isTaskModalVisible = true;
    }

    openDeleteModal(task: Task): void {
        this.taskToDelete = task;
        this.isDeleteModalVisible = true;
    }

    closeTaskModal(): void {
        this.isTaskModalVisible = false;
        this.selectedTask = undefined;
    }

    closeDeleteModal(): void {
        this.isDeleteModalVisible = false;
        this.taskToDelete = null;
    }

    handleTaskSave(taskData: Task): void {
        if (this.selectedTask && this.selectedTask.id) {
            this.taskService
                .updateTask(this.selectedTask.id, taskData)
                .subscribe({
                    next: () => {
                        this.loadTasks();
                        this.closeTaskModal();
                    },
                    error: (err) => {
                        this.errorMessage =
                            'Failed to update task. Please try again.';
                        console.error('Error updating task:', err);
                    },
                });
        } else {
            this.taskService.createTask(taskData).subscribe({
                next: () => {
                    this.loadTasks();
                    this.closeTaskModal();
                },
                error: (err) => {
                    this.errorMessage =
                        'Failed to create task. Please try again.';
                    console.error('Error creating task:', err);
                },
            });
        }
    }

    handleTaskDelete(): void {
        if (this.taskToDelete && this.taskToDelete.id) {
            this.taskService.deleteTask(this.taskToDelete.id).subscribe({
                next: () => {
                    this.loadTasks();
                    this.closeDeleteModal();
                },
                error: (err) => {
                    this.errorMessage =
                        'Failed to delete task. Please try again.';
                    console.error('Error deleting task:', err);
                },
            });
        }
    }

    getStatusClass(status: TaskStatus): string {
        switch (status) {
            case TaskStatus.TODO:
                return 'status-todo';
            case TaskStatus.IN_PROGRESS:
                return 'status-in-progress';
            case TaskStatus.DONE:
                return 'status-done';
            default:
                return '';
        }
    }

    formatDate(date: Date | undefined): string {
        if (!date) return '-';
        return new Date(date).toLocaleDateString();
    }

    logout(): void {
        this.authService.logout().subscribe(() => {});
    }
}
