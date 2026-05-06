package com.event.management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.event.management.event_management_system.Event;
import com.event.management.event_management_system.User;

@Repository
public interface EventRepository extends JpaRepository<Event, Long>{


	
	List<Event> findByCategoryId(Long categoryId);
	
	
	 List<Event> findByTitleContainingIgnoreCase(String title);
	
	//Event with tickets availabe
	 List<Event> findByAvailableTicketsGreaterThan(Integer ticket);

	    
	
}
