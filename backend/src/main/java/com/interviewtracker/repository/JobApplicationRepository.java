package com.interviewtracker.repository;

import com.interviewtracker.model.JobApplication;
import com.interviewtracker.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    List<JobApplication> findByOwner(User owner);
}
