package com.employee.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
//WE HAVE CREATED EMPLOYEE CLASS AND ADDED ALL THE NECESSARY ANNOTATIONS

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class Employee {
	@Id
	@GeneratedValue(strategy=GenerationType.AUTO)
	private Long id;
	
	private String name;
	
	private String email;
	
	private Integer salary;
	
	public Long getId() {
	    return id;
	}

	public void setId(Long id) {
	    this.id = id;
	}

	public String getName() {
	    return name;
	}

	public void setName(String name) {
	    this.name = name;
	}

	public String getEmail() {
	    return email;
	}

	public void setEmail(String email) {
	    this.email = email;
	}

	public Integer getSalary() {
	    return salary;
	}

	public void setSalary(Integer salary) {
	    this.salary = salary;
	}

}
