package com.ryanpp.cafe.admin;

import com.ryanpp.cafe.menu.Menu;
import com.ryanpp.cafe.menu.MenuCategory;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * 테스트 데이터 업로드용 CSV 파서.
 * 헤더: name,category,price,description,emoji,soldOut
 */
public final class MenuCsvParser {

    private MenuCsvParser() {
    }

    public static List<Menu> parse(String csv) {
        List<Menu> menus = new ArrayList<>();
        String[] lines = csv.replace("\r", "").split("\n");
        for (int i = 0; i < lines.length; i++) {
            String line = lines[i].strip();
            if (line.isEmpty() || (i == 0 && line.toLowerCase(Locale.ROOT).startsWith("name,"))) {
                continue;
            }
            List<String> cols = splitLine(line);
            if (cols.size() < 3) {
                throw new IllegalArgumentException((i + 1) + "번째 줄: 최소 name,category,price 3개 열이 필요합니다.");
            }
            try {
                menus.add(new Menu(
                        cols.get(0),
                        MenuCategory.valueOf(cols.get(1).toUpperCase(Locale.ROOT)),
                        Integer.parseInt(cols.get(2)),
                        cols.size() > 3 ? cols.get(3) : "",
                        cols.size() > 4 ? cols.get(4) : "☕",
                        cols.size() > 5 && Boolean.parseBoolean(cols.get(5))));
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException((i + 1) + "번째 줄 형식 오류: " + e.getMessage());
            }
        }
        return menus;
    }

    static List<String> splitLine(String line) {
        List<String> out = new ArrayList<>();
        StringBuilder cur = new StringBuilder();
        boolean quoted = false;
        for (int i = 0; i < line.length(); i++) {
            char c = line.charAt(i);
            if (c == '"') {
                if (quoted && i + 1 < line.length() && line.charAt(i + 1) == '"') {
                    cur.append('"');
                    i++;
                } else {
                    quoted = !quoted;
                }
            } else if (c == ',' && !quoted) {
                out.add(cur.toString().strip());
                cur.setLength(0);
            } else {
                cur.append(c);
            }
        }
        out.add(cur.toString().strip());
        return out;
    }
}
