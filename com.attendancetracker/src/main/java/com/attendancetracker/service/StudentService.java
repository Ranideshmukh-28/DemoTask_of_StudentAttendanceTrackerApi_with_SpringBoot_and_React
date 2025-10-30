package com.attendancetracker.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.attendancetracker.dao.StudentRepository;
import com.attendancetracker.entity.Student;

@Service
public class StudentService {
	
	private final StudentRepository repository;


	public StudentService(StudentRepository repository) {
	this.repository = repository;
	}


	public List<Student> listAll() {
	return repository.findAll();
	}


	public Student create(String name) {
	Student s = new Student(name);
	return repository.save(s);
	}


	public Optional<Student> toggleAttendance(Long id) {
	return repository.findById(id)
	.map(s -> {
	s.setPresent(!s.isPresent());
	return repository.save(s);
	});
	}
}

