package com.attendancetracker.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.attendancetracker.entity.Student;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
	
}


