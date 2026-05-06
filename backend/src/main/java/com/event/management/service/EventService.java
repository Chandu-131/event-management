package com.event.management.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.stereotype.Service;

import com.event.management.event_management_system.Event;
import com.event.management.repository.EventRepository;

@Service
public class EventService {
	
	@Autowired  //no need to create new eventrepositoy
	private EventRepository eventRepository;
	
	
	
	public Event saveEvent(Event event) {
		
		return eventRepository.save(event);
	}
	
	public List<Event> getAllEvents(){
		
		
	return eventRepository.findAll();	
	}
	
	
	public Event getEventById(Long id) {
	return	eventRepository.findById(id).orElse(null);
	}

	public void deleteEvent(Long id) {
		eventRepository.deleteById(id);
	}
	
	
	public boolean bookTicket(Long eventId, Integer numberOfTickets) {
		
		 Event event=eventRepository.findById(eventId).orElse(null);
		 
		 if(event == null) {
			 return false;
		 }
		 if(event.getAvailableTickets() < numberOfTickets) {
			 return false;
		 }
		 
		 Integer newAvaInteger = event.getAvailableTickets() -numberOfTickets;
		 event.setAvailableTickets(newAvaInteger);
		 
		eventRepository.save(event);
		 
		 return true;
	}
}
