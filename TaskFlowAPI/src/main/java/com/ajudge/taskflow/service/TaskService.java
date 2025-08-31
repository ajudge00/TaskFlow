package com.ajudge.taskflow.service;

import com.ajudge.taskflow.dto.TaskRequest;
import com.ajudge.taskflow.dto.TaskResponse;
import com.ajudge.taskflow.mapper.TaskMapper;
import com.ajudge.taskflow.model.Task;
import com.ajudge.taskflow.model.User;
import com.ajudge.taskflow.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {
    private final TaskRepository taskRepository;
    private final TaskMapper taskMapper;

    public TaskResponse createTask(TaskRequest taskRequest, User user) {
        if (taskRepository.existsByUserAndTitle(user, taskRequest.getTitle())) {
            throw new RuntimeException("A task with this title already exists.");
        }

        Task task = taskMapper.toEntity(taskRequest);
        task.setUser(user);
        Task savedTask = taskRepository.save(task);
        return taskMapper.toResponse(savedTask);
    }

    public List<TaskResponse> findAllTasksForUser(User user) {
        return taskRepository.findByUser(user).stream()
                .map(taskMapper::toResponse)
                .toList();
    }

    public TaskResponse findTaskByIdAndUser(Long id, User user) {
        Task task = taskRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new RuntimeException("Task not found or access denied."));

        return taskMapper.toResponse(task);
    }


    @Transactional
    public TaskResponse updateTask(Long id, TaskRequest taskRequest, User user) {
        Task task = taskRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new RuntimeException("Task not found or access denied."));

        if (!task.getTitle().equals(taskRequest.getTitle()) &&
                taskRepository.existsByUserAndTitle(user, taskRequest.getTitle())) {
            throw new RuntimeException("A task with this title already exists.");
        }

        task.setTitle(taskRequest.getTitle());
        task.setDescription(taskRequest.getDescription());
        task.setStatus(taskRequest.getStatus());
        task.setDueDate(taskRequest.getDueDate());

        Task updatedTask = taskRepository.save(task);
        return taskMapper.toResponse(updatedTask);
    }

    @Transactional
    public void deleteTask(Long id, User user) {
        Task task = taskRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new RuntimeException("Task not found or access denied."));

        taskRepository.delete(task);
    }
}
