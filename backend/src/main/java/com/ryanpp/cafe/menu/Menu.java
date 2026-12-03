package com.ryanpp.cafe.menu;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Menu {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MenuCategory category;

    @Column(nullable = false)
    private int price;

    @Column(length = 500)
    private String description;

    private String imageEmoji;

    private boolean soldOut;

    protected Menu() {
    }

    public Menu(String name, MenuCategory category, int price, String description, String imageEmoji, boolean soldOut) {
        this.name = name;
        this.category = category;
        this.price = price;
        this.description = description;
        this.imageEmoji = imageEmoji;
        this.soldOut = soldOut;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public MenuCategory getCategory() { return category; }
    public int getPrice() { return price; }
    public String getDescription() { return description; }
    public String getImageEmoji() { return imageEmoji; }
    public boolean isSoldOut() { return soldOut; }
}
