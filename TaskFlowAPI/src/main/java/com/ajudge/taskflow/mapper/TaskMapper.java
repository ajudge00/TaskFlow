package com.ajudge.taskflow.mapper;

import com.ajudge.taskflow.dto.TaskRequest;
import com.ajudge.taskflow.dto.TaskResponse;
import com.ajudge.taskflow.model.Task;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class TaskMapper {
    private final ModelMapper modelMapper;

    public TaskResponse toResponse(Task task) {
        return modelMapper.map(task, TaskResponse.class);
    }

    public Task toEntity(TaskRequest request) {
        return modelMapper.map(request, Task.class);
    }

    public void updateEntityFromRequest(TaskRequest request, Task task) {
        modelMapper.map(request, task);
    }
}