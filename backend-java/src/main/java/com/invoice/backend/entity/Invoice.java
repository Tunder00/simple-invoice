package com.invoice.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import com.fasterxml.jackson.annotation.JsonProperty;


@Entity
@Table(name = "invoices")
@Data
public class Invoice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonProperty("item_name")
    private String itemName;

    @NotNull
    @Min(1)
    private Double price;

    @NotNull
    @Min(1)
    private Integer quantity;

    private Double subtotal;

    private Double tax;

    private Double totalAmount;
}
