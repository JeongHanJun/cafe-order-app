package com.ryanpp.cafe.order;

import jakarta.persistence.Embeddable;

@Embeddable
public class OrderLine {

    private Long menuId;
    private String menuName;
    private int unitPrice;
    private int quantity;

    protected OrderLine() {
    }

    public OrderLine(Long menuId, String menuName, int unitPrice, int quantity) {
        this.menuId = menuId;
        this.menuName = menuName;
        this.unitPrice = unitPrice;
        this.quantity = quantity;
    }

    public int lineTotal() {
        return unitPrice * quantity;
    }

    public Long getMenuId() { return menuId; }
    public String getMenuName() { return menuName; }
    public int getUnitPrice() { return unitPrice; }
    public int getQuantity() { return quantity; }
}
