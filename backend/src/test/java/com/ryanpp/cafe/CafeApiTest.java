package com.ryanpp.cafe;

import static org.hamcrest.Matchers.greaterThan;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class CafeApiTest {

    @Autowired
    MockMvc mvc;

    @Test
    void listsSampleMenus() throws Exception {
        mvc.perform(get("/api/menus"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(10)));
    }

    @Test
    void filtersMenusByCategory() throws Exception {
        mvc.perform(get("/api/menus").param("category", "DESSERT"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));
    }

    @Test
    void placesOrderAndCalculatesTotal() throws Exception {
        String body = """
                {"customerName":"홍길동","items":[{"menuId":1,"quantity":2},{"menuId":9,"quantity":1}]}
                """;
        mvc.perform(post("/api/orders").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.totalPrice").value(4000 * 2 + 5800))
                .andExpect(jsonPath("$.status").value("RECEIVED"));

        mvc.perform(get("/api/orders").param("customerName", "홍길동"))
                .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void getsOrderById() throws Exception {
        String body = """
                {"customerName":"김철수","items":[{"menuId":2,"quantity":1}]}
                """;
        mvc.perform(post("/api/orders").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated());

        mvc.perform(get("/api/orders/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.customerName").value("김철수"))
                .andExpect(jsonPath("$.items[0].menuName").value("카페라떼"));

        mvc.perform(get("/api/orders/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsSoldOutMenu() throws Exception {
        String body = """
                {"customerName":"홍길동","items":[{"menuId":4,"quantity":1}]}
                """;
        mvc.perform(post("/api/orders").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isConflict());
    }

    @Test
    void rejectsInvalidQuantity() throws Exception {
        String body = """
                {"customerName":"홍길동","items":[{"menuId":1,"quantity":0}]}
                """;
        mvc.perform(post("/api/orders").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void adminCsvImportRequiresToken() throws Exception {
        String csv = "name,category,price,description,emoji,soldOut\n테스트커피,COFFEE,3000,설명,☕,false\n";
        mvc.perform(post("/api/admin/data/menus").contentType("text/csv").content(csv))
                .andExpect(status().isUnauthorized());

        mvc.perform(post("/api/admin/data/menus").contentType("text/csv").content(csv)
                        .header("X-Admin-Token", "dev-admin-token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.imported").value(1));

        mvc.perform(get("/api/menus"))
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].price", greaterThan(0)));
    }
}
