package com.ryanpp.cafe.order;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record OrderRequest(
        @NotBlank(message = "주문자 이름을 입력해주세요.")
        @Size(max = 30)
        String customerName,

        @NotNull
        @Valid
        List<Item> items
) {
    public record Item(@NotNull Long menuId, int quantity) {
    }
}
