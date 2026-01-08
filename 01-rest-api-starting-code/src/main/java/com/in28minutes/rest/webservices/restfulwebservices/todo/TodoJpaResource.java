package com.in28minutes.rest.webservices.restfulwebservices.todo;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.in28minutes.rest.webservices.restfulwebservices.todo.repository.TodoRepository;

@RestController
public class TodoJpaResource {
	
	private TodoService todoService;
	
	private TodoRepository todoRepository;
	
	public TodoJpaResource(TodoService todoService, TodoRepository todoRepository) {
		this.todoService = todoService;
		this.todoRepository = todoRepository;
	}
	
	@GetMapping("/users/{userName}/todos")
	public List<Todo> reterieveTodos(@PathVariable String userName) {
//		return todoService.findByUsername(userName);
		return todoRepository.findByUsername(userName);
	}
	
	@GetMapping("/users/{userName}/todos/{id}")
	public Todo reterieveTodo(@PathVariable String userName, @PathVariable int id) {
//		return todoService.findById(id);
		return todoRepository.findById(id).get();
	}
	
	@DeleteMapping("/users/{userName}/todos/{id}")
	public ResponseEntity<Void> deleteTodoById(@PathVariable String userName, @PathVariable int id) {
//		todoService.deleteById(id);
		todoRepository.deleteById(id);
		return ResponseEntity.noContent().build();
	}
	
	@PutMapping("/users/{userName}/todos/{id}")
	public Todo updateTodoById(@PathVariable String userName, @PathVariable int id,
			@RequestBody Todo todo) {
//		todoService.updateTodo(todo);
		todoRepository.save(todo);
		return todo;
	}
	
	@PostMapping("/users/{userName}/todos")
	public Todo createTodo(@PathVariable String userName,
			@RequestBody Todo todo) {
		todo.setUsername(userName);
        todo.setId(null);
        return todoRepository.save(todo);
//		Todo createdTodo = todoService.addTodo(userName, todo.getDescription(),
//				todo.getTargetDate(), todo.isDone());
//		return createdTodo;
	}
	

}
