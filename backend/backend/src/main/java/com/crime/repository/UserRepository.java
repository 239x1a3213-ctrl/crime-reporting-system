package com.crime.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.crime.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
    
    
}
