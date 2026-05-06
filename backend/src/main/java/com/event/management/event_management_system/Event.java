package com.event.management.event_management_system;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name="events")
@Data
public class Event {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@Column(nullable = false)
	private String title;
	
	@Column(nullable = false)
	private String description;
	
	@Column(nullable = false)
	private String venue;   //Hyderabad Convention Center
	
	@Column (nullable= false)
	private String venueType;  //"INDOOR","OUTDOOR"
   
	@Column(nullable = false)
	private String location;  //"Hitech City,hyd"
	
	
	@Column(nullable =false)
	private Integer totalTickets;
	
	@Column(nullable=false)
	private Integer availableTickets;
	
	
	@Column(nullable=false)
	private Double ticketPrice;
	
	@Column(nullable=false)//localdateandtime import
	private LocalDateTime startDateTime;
	
	@Column(nullable=false)
	private LocalDateTime endDateTime;

	// Add getter and setter:
	public LocalDateTime getEndDateTime() {
	    return endDateTime;
	}

	public void setEndDateTime(LocalDateTime endDateTime) {
	    this.endDateTime = endDateTime;
	}
	
	
	private String imageUrl;
	
	@ManyToOne       //like for ai_workshop,java webinar...to one category TECHNOLOGY
	@JoinColumn(name="created_id")
	private EventCategory category;//refer to EventCategory object
	
	@ManyToOne
	@JoinColumn(name ="created_by")
	private User createdBy;//refer to User object

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getVenue() {
		return venue;
	}

	public void setVenue(String venue) {
		this.venue = venue;
	}

	public String getVenueType() {
		return venueType;
	}

	public void setVenueType(String venueType) {
		this.venueType = venueType;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public Integer getTotalTickets() {
		return totalTickets;
	}

	public void setTotalTickets(Integer totalTickets) {
		this.totalTickets = totalTickets;
	}

	public Integer getAvailableTickets() {
		return availableTickets;
	}

	public void setAvailableTickets(Integer availableTickets) {
		this.availableTickets = availableTickets;
	}

	public Double getTicketPrice() {
		return ticketPrice;
	}

	public void setTicketPrice(Double ticketPrice) {
		this.ticketPrice = ticketPrice;
	}

	public LocalDateTime getStartDateTime() {
		return startDateTime;
	}

	public void setStartDateTime(LocalDateTime startDateTime) {
		this.startDateTime = startDateTime;
	}

	public String getImageUrl() {
		return imageUrl;
	}

	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}

	public EventCategory getCategory() {
		return category;
	}

	public void setCategory(EventCategory category) {
		this.category = category;
	}

	public User getCreatedBy() {
		return createdBy;
	}

	public void setCreatedBy(User createdBy) {
		this.createdBy = createdBy;
	}

	
	
	
	
}
