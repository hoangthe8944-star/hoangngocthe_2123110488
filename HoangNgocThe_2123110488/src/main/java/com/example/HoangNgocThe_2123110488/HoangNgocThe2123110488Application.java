package com.example.HoangNgocThe_2123110488;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController  
public class HoangNgocThe2123110488Application {

	public static void main(String[] args) {
		SpringApplication.run(HoangNgocThe2123110488Application.class, args);
	}
	@RequestMapping("/")
	public String hello() {
		return "hello";
	}

}
