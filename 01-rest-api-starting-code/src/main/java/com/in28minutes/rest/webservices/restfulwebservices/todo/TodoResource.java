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

// @RestController
public class TodoResource {
	
	private TodoService todoService;
	
	public TodoResource(TodoService todoService) {
		this.todoService = todoService;
	}
	
	@GetMapping("/users/{userName}/todos")
	public List<Todo> reterieveTodos(@PathVariable String userName) {
		return todoService.findByUsername(userName);
	}
	
	@GetMapping("/users/{userName}/todos/{id}")
	public Todo reterieveTodo(@PathVariable String userName, @PathVariable int id) {
		return todoService.findById(id);
	}
	
	@DeleteMapping("/users/{userName}/todos/{id}")
	public ResponseEntity<Void> deleteTodoById(@PathVariable String userName, @PathVariable int id) {
		todoService.deleteById(id);
		return ResponseEntity.noContent().build();
	}
	
	@PutMapping("/users/{userName}/todos/{id}")
	public Todo updateTodoById(@PathVariable String userName, @PathVariable int id,
			@RequestBody Todo todo) {
		todoService.updateTodo(todo);
		return todo;
	}
	
	@PostMapping("/users/{userName}/todos")
	public Todo createTodo(@PathVariable String userName,
			@RequestBody Todo todo) {
		Todo createdTodo = todoService.addTodo(userName, todo.getDescription(),
				todo.getTargetDate(), todo.isDone());
		return createdTodo;
	}
	

}

