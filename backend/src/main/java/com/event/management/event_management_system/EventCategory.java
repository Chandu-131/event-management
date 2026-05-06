package com.event.management.event_management_system;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name="event_categories")
@Data
public class EventCategory {
@Id
@GeneratedValue(strategy= GenerationType.IDENTITY)
private Long id;

@Column(nullable = false,unique=true)
//Technology ,Entertainment,education
private String name;


@Column(length = 1000)
private String description;

@OneToMany(mappedBy = "category",cascade = CascadeType.ALL)
private List<Event> events;


	
	
}
