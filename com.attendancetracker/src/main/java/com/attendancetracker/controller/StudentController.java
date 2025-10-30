package com.attendancetracker.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMethod;


import com.attendancetracker.entity.Student;
import com.attendancetracker.service.StudentService;

@CrossOrigin(
    origins = "http://localhost:5179",
    allowedHeaders = "*",
    methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE}
)
@RestController
@RequestMapping("/api/students")
public class StudentController {

	private final StudentService studentService;


	public StudentController(StudentService studentService) {
	this.studentService = studentService;
	}


	@GetMapping
	public List<Student> getAll() {
	return studentService.listAll();
	}


	@PostMapping
	public ResponseEntity<Student> create(@RequestBody Student payload) {
	if (payload.getName() == null || payload.getName().trim().isEmpty()) {
	return ResponseEntity.badRequest().build();
	}
	Student created = studentService.create(payload.getName().trim());
	return ResponseEntity.created(URI.create("/api/students/" + created.getId())).body(created);
	}


	@PutMapping("/attendance/{id}")
	public ResponseEntity<Student> toggleAttendance(@PathVariable Long id) {
	return studentService.toggleAttendance(id)
	.map(ResponseEntity::ok)
	.orElseGet(() -> ResponseEntity.notFound().build());
	}
	}


