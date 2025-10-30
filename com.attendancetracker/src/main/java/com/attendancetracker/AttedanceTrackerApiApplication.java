package com.attendancetracker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AttedanceTrackerApiApplication {

	public static void main(String[] args) {
		SpringApplication.run(AttedanceTrackerApiApplication.class, args);
		
		System.err.println("Application is Started...");
	}

}
