package com.todo.controller;

import com.todo.model.Todo;
import com.todo.model.User;
import com.todo.repository.UserRepository;
import com.todo.repository.TodoRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:5173")
public class TodoController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TodoRepository todoRepository;

    @GetMapping("/test")
    public String test() {
        return "TodoController working";
    }

    
    @PostMapping("/user/{userId}")
    public Todo createTodo(
            @PathVariable Long userId,
            @RequestBody Todo todo) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        todo.setUser(user);

        return todoRepository.save(todo);
    }

    
    @GetMapping("/user/{userId}")
    public List<Todo> getTodos(@PathVariable Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return todoRepository.findByUser(user);
    }

   
    @DeleteMapping("/{id}")
    public void deleteTodo(@PathVariable Long id) {
        todoRepository.deleteById(id);
    }

   
    @PutMapping("/toggle/{id}")
    public Todo toggleTodo(@PathVariable Long id) {

        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));

        todo.setCompleted(!todo.isCompleted());

        return todoRepository.save(todo);
    }
}