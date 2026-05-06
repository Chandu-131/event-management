package com.event.management.controller;

//import java.security.KeyStore.Entry;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
//import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.event.management.event_management_system.Event;

import com.event.management.service.EventService;

import org.springframework.web.bind.annotation.RequestMethod;  


@RestController

@RequestMapping("/api/events")
public class EventController {


	

	    @Autowired
	    private EventService eventService;
	    
	    // REMOVE: @Autowired private EmailService emailService;

	    @PostMapping("/add")
	    public ResponseEntity<Event> addEvent(@RequestBody Event event){
	        Event savedEvent = eventService.saveEvent(event);
	        return ResponseEntity.ok(savedEvent); 
	    }
	    
	    @GetMapping("/all")
	    public ResponseEntity<List<Event>> getAllEvents(){
	        List<Event> events = eventService.getAllEvents();
	        return ResponseEntity.ok(events);
	    }
	    
	    @GetMapping("/{id}")
	    public ResponseEntity<Event> getEntityById(@PathVariable Long id){
	        Event event = eventService.getEventById(id);
	        if(event == null) {
	            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
	        }
	        return ResponseEntity.ok(event);
	    }
	    
	    @PutMapping("/update/{id}")	
	    public ResponseEntity<Event> updateEvent(
	            @PathVariable Long id,
	            @RequestBody Event eventDetails){
	        
	        Event existingEvent = eventService.getEventById(id);
	        if(existingEvent == null) {
	            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
	        }
	        
	        existingEvent.setTitle(eventDetails.getTitle());
	        existingEvent.setDescription(eventDetails.getDescription());
	        existingEvent.setVenue(eventDetails.getVenue());
	        existingEvent.setTicketPrice(eventDetails.getTicketPrice());
	        existingEvent.setTotalTickets(eventDetails.getTotalTickets());
	        existingEvent.setAvailableTickets(eventDetails.getAvailableTickets());
	        
	        Event updatedEvent = eventService.saveEvent(existingEvent);
	        
	        return ResponseEntity.ok(updatedEvent);
	    }

	    @DeleteMapping("/delete/{id}")
	    public ResponseEntity<String> deleteEvent(@PathVariable Long id){
	        Event event = eventService.getEventById(id);
	        if(event == null) {
	            return ResponseEntity.status(HttpStatus.NOT_FOUND)
	                    .body("Event with id " + id + " not found");
	        }
	        eventService.deleteEvent(id);
	        return ResponseEntity.ok("Event deleted successfully");
	    }

	    @RequestMapping(value = "/{id}/book", method = {RequestMethod.GET, RequestMethod.POST})
	    public String bookEventTicket(
	            @PathVariable Long id,
	            @RequestParam Integer tickets) {
	        
	        boolean success = eventService.bookTicket(id, tickets);
	        
	        if (success) {
	            return "Booking confirmed for " + tickets + " tickets!";
	        } else {
	            return "Booking failed - not enough tickets";
	        }
	    }
	}