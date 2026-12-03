package com.ryanpp.cafe.order;

import com.ryanpp.cafe.menu.Menu;
import com.ryanpp.cafe.menu.MenuRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class OrderService {

    public static final int MAX_QUANTITY_PER_ITEM = 20;

    private final OrderRepository orderRepository;
    private final MenuRepository menuRepository;

    public OrderService(OrderRepository orderRepository, MenuRepository menuRepository) {
        this.orderRepository = orderRepository;
        this.menuRepository = menuRepository;
    }

    @Transactional
    public CafeOrder place(OrderRequest request) {
        if (request.items().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "주문할 메뉴를 선택해주세요.");
        }
        List<OrderLine> lines = request.items().stream().map(item -> {
            if (item.quantity() < 1 || item.quantity() > MAX_QUANTITY_PER_ITEM) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "수량은 1~" + MAX_QUANTITY_PER_ITEM + "개 사이여야 합니다.");
            }
            Menu menu = menuRepository.findById(item.menuId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "존재하지 않는 메뉴입니다."));
            if (menu.isSoldOut()) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, menu.getName() + "은(는) 품절입니다.");
            }
            return new OrderLine(menu.getId(), menu.getName(), menu.getPrice(), item.quantity());
        }).toList();
        return orderRepository.save(new CafeOrder(request.customerName().trim(), lines));
    }

    @Transactional(readOnly = true)
    public List<CafeOrder> list(String customerName) {
        if (customerName == null || customerName.isBlank()) {
            return orderRepository.findAllByOrderByCreatedAtDesc();
        }
        return orderRepository.findByCustomerNameOrderByCreatedAtDesc(customerName.trim());
    }

    @Transactional(readOnly = true)
    public CafeOrder get(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "주문을 찾을 수 없습니다."));
    }

    @Transactional
    public CafeOrder changeStatus(Long id, OrderStatus status) {
        CafeOrder order = get(id);
        order.changeStatus(status);
        return order;
    }
}
