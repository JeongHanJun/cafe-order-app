package com.ryanpp.cafe.order;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<CafeOrder, Long> {
    List<CafeOrder> findAllByOrderByCreatedAtDesc();
    List<CafeOrder> findByCustomerNameOrderByCreatedAtDesc(String customerName);
}
