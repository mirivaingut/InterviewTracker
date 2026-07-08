package com.interviewtracker.service;

import com.interviewtracker.model.JobApplication;
import com.interviewtracker.model.User;
import com.interviewtracker.repository.JobApplicationRepository;
import com.interviewtracker.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final UserRepository userRepository;

    public JobApplicationService(JobApplicationRepository jobApplicationRepository, UserRepository userRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.userRepository = userRepository;
    }

    public List<JobApplication> getApplicationsForCurrentUser() {
        User currentUser = getCurrentUser();
        return jobApplicationRepository.findByOwner(currentUser);
    }

    public JobApplication createApplication(JobApplication application) {
        User currentUser = getCurrentUser();
        application.setOwner(currentUser);
        return jobApplicationRepository.save(application);
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}