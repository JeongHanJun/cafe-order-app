package com.ryanpp.cafe.menu;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MenuRepository extends JpaRepository<Menu, Long> {
    List<Menu> findByCategoryOrderByIdAsc(MenuCategory category);
    List<Menu> findAllByOrderByIdAsc();
}
