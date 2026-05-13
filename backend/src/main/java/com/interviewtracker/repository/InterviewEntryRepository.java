package com.interviewtracker.repository;

import com.interviewtracker.model.InterviewEntry;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewEntryRepository extends JpaRepository<InterviewEntry, Long> {
}
