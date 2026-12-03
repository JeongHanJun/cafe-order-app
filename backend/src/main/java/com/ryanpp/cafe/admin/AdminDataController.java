package com.ryanpp.cafe.admin;

import com.ryanpp.cafe.menu.Menu;
import com.ryanpp.cafe.menu.MenuRepository;
import com.ryanpp.cafe.order.OrderRepository;
import java.security.MessageDigest;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/**
 * 피드백 플랫폼(관리자 화면)에서 테스트 데이터를 주입하기 위한 API.
 * X-Admin-Token 헤더가 환경변수 CAFE_ADMIN_TOKEN 값과 일치해야 한다.
 */
@RestController
@RequestMapping("/api/admin/data")
public class AdminDataController {

    private final MenuRepository menuRepository;
    private final OrderRepository orderRepository;
    private final String adminToken;

    public AdminDataController(MenuRepository menuRepository,
                               OrderRepository orderRepository,
                               @Value("${cafe.admin-token}") String adminToken) {
        this.menuRepository = menuRepository;
        this.orderRepository = orderRepository;
        this.adminToken = adminToken;
    }

    @PostMapping(value = "/menus", consumes = {"text/csv", "text/plain"})
    @Transactional
    public Map<String, Object> replaceMenus(@RequestHeader(value = "X-Admin-Token", required = false) String token,
                                            @RequestBody String csv) {
        checkToken(token);
        List<Menu> menus;
        try {
            menus = MenuCsvParser.parse(csv);
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, e.getMessage());
        }
        orderRepository.deleteAll();
        menuRepository.deleteAll();
        menuRepository.saveAll(menus);
        return Map.of("imported", menus.size());
    }

    @PostMapping("/reset-orders")
    @Transactional
    public Map<String, Object> resetOrders(@RequestHeader(value = "X-Admin-Token", required = false) String token) {
        checkToken(token);
        long count = orderRepository.count();
        orderRepository.deleteAll();
        return Map.of("deleted", count);
    }

    private void checkToken(String token) {
        if (token == null || !MessageDigest.isEqual(
                token.getBytes(StandardCharsets.UTF_8), adminToken.getBytes(StandardCharsets.UTF_8))) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "관리자 토큰이 올바르지 않습니다.");
        }
    }
}
