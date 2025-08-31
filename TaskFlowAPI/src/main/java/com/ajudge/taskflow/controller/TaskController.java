package com.ajudge.taskflow.controller;

import com.ajudge.taskflow.dto.TaskRequest;
import com.ajudge.taskflow.dto.TaskResponse;
import com.ajudge.taskflow.model.Task;
import com.ajudge.taskflow.model.User;
import com.ajudge.taskflow.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {
    private final TaskService taskService;

    @GetMapping
    public ResponseEntity<List<TaskResponse>> getAllTasks() {
        User currentUser = getCurrentUser();
        List<TaskResponse> tasks = taskService.findAllTasksForUser(currentUser);
        return ResponseEntity.ok(tasks);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTaskById(@PathVariable Long id) {
        User currentUser = getCurrentUser();
        TaskResponse task = taskService.findTaskByIdAndUser(id, currentUser);
        return ResponseEntity.ok(task);
    }

    @PostMapping
    public ResponseEntity<TaskResponse> createTask(@RequestBody TaskRequest taskRequest) {
        User currentUser = getCurrentUser();
        TaskResponse createdTask = taskService.createTask(taskRequest, currentUser);
        return new ResponseEntity<>(createdTask, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(@PathVariable Long id, @RequestBody TaskRequest taskDetails) {
        User currentUser = getCurrentUser();
        TaskResponse updatedTask = taskService.updateTask(id, taskDetails, currentUser);
        return ResponseEntity.ok(updatedTask);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        User currentUser = getCurrentUser();
        taskService.deleteTask(id, currentUser);
        return ResponseEntity.noContent().build();
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return (User) authentication.getPrincipal();
    }
}
