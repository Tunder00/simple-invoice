package com.invoice.backend.controller;

import com.invoice.backend.dto.*;
import com.invoice.backend.exception.ResourceNotFoundException;
import com.invoice.backend.entity.Invoice;
import com.invoice.backend.service.InvoiceService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
@RequestMapping("/api/invoices")
@CrossOrigin(origins = "http://localhost:5173")
public class InvoiceController {

    private final InvoiceService invoiceService;

    public InvoiceController(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    @PostMapping
    public InvoiceResponseDTO createInvoice(
            @Valid @RequestBody InvoiceRequestDTO dto) {
        return invoiceService.createInvoice(dto);
    }
    @GetMapping
    public List<InvoiceResponseDTO> getAllInvoices() {
        return invoiceService.getAllInvoices();
    }

    @PutMapping("/{id}")
    public InvoiceResponseDTO updateInvoice(
            @PathVariable Long id,
            @Valid @RequestBody InvoiceRequestDTO dto) {

        return invoiceService.updateInvoice(id, dto);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteInvoice(@PathVariable Long id) {
        invoiceService.deleteInvoice(id);
    }

    @GetMapping("/{id}")
    public InvoiceResponseDTO getInvoice(@PathVariable Long id) {

        Invoice invoice = invoiceService.getInvoiceById(id);

        InvoiceResponseDTO dto = new InvoiceResponseDTO();
        dto.setId(invoice.getId());
        dto.setItemName(invoice.getItemName());
        dto.setPrice(invoice.getPrice());
        dto.setQuantity(invoice.getQuantity());
        dto.setSubtotal(invoice.getSubtotal());
        dto.setTax(invoice.getTax());
        dto.setTotalAmount(invoice.getTotalAmount());

        return dto;
    }
    @DeleteMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAllInvoices() {
        invoiceService.deleteAllInvoices();
    }

}
