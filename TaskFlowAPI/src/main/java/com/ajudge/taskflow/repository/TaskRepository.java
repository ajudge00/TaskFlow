package com.ajudge.taskflow.repository;

import com.ajudge.taskflow.model.Task;
import com.ajudge.taskflow.model.TaskStatus;
import com.ajudge.taskflow.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUser(User user);
    List<Task> findByUserAndStatus(User user, TaskStatus status);
    // task titles should be unique per user :)
    boolean existsByUserAndTitle(User user, String title);
    Optional<Task> findByIdAndUser(Long id, User user);
}
