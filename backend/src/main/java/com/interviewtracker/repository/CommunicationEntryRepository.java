package com.interviewtracker.repository;

import com.interviewtracker.model.CommunicationEntry;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunicationEntryRepository extends JpaRepository<CommunicationEntry, Long> {
}
