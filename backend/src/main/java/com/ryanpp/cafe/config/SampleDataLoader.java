package com.ryanpp.cafe.config;

import com.ryanpp.cafe.menu.Menu;
import com.ryanpp.cafe.menu.MenuCategory;
import com.ryanpp.cafe.menu.MenuRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/** DB가 비어 있으면 기본(가짜) 메뉴 데이터를 넣는다. */
@Component
public class SampleDataLoader implements CommandLineRunner {

    private final MenuRepository menuRepository;

    public SampleDataLoader(MenuRepository menuRepository) {
        this.menuRepository = menuRepository;
    }

    @Override
    public void run(String... args) {
        if (menuRepository.count() > 0) {
            return;
        }
        menuRepository.saveAll(List.of(
                new Menu("아메리카노", MenuCategory.COFFEE, 4000, "깔끔하고 진한 에스프레소에 물을 더한 기본 커피", "☕", false),
                new Menu("카페라떼", MenuCategory.COFFEE, 4500, "에스프레소와 부드러운 우유의 조화", "🥛", false),
                new Menu("바닐라라떼", MenuCategory.COFFEE, 5000, "달콤한 바닐라 시럽을 더한 라떼", "🍦", false),
                new Menu("콜드브루", MenuCategory.COFFEE, 4800, "12시간 저온 추출한 깊은 풍미", "🧊", true),
                new Menu("초코라떼", MenuCategory.NON_COFFEE, 4800, "진한 초콜릿과 우유", "🍫", false),
                new Menu("딸기스무디", MenuCategory.NON_COFFEE, 5500, "생딸기를 갈아 만든 스무디", "🍓", false),
                new Menu("얼그레이", MenuCategory.TEA, 4300, "베르가못 향이 은은한 홍차", "🫖", false),
                new Menu("유자차", MenuCategory.TEA, 4500, "국내산 유자청으로 만든 따뜻한 차", "🍋", false),
                new Menu("치즈케이크", MenuCategory.DESSERT, 5800, "꾸덕한 뉴욕 치즈케이크", "🍰", false),
                new Menu("크로플", MenuCategory.DESSERT, 4500, "겉바속촉 크루아상 와플", "🧇", false)
        ));
    }
}
