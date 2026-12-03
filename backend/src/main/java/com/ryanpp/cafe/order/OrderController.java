package com.ryanpp.cafe.order;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CafeOrder place(@Valid @RequestBody OrderRequest request) {
        return orderService.place(request);
    }

    @GetMapping
    public List<CafeOrder> list(@RequestParam(required = false) String customerName) {
        return orderService.list(customerName);
    }

    @GetMapping("/{id}")
    public CafeOrder get(@PathVariable Long id) {
        return orderService.get(id);
    }

    @PatchMapping("/{id}/status")
    public CafeOrder changeStatus(@PathVariable Long id, @RequestParam OrderStatus status) {
        return orderService.changeStatus(id, status);
    }
}
