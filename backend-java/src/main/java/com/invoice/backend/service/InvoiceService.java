package com.invoice.backend.service;

import com.invoice.backend.entity.Invoice;
import com.invoice.backend.dto.*;
import com.invoice.backend.repository.InvoiceRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.List;
import java.util.Optional;
import com.invoice.backend.exception.InvoiceNotFoundException;

import java.util.Map;

@Service
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final RestTemplate restTemplate;

    public InvoiceService(InvoiceRepository invoiceRepository,
                          RestTemplate restTemplate) {
        this.invoiceRepository = invoiceRepository;
        this.restTemplate = restTemplate;
    }

    public InvoiceResponseDTO createInvoice(InvoiceRequestDTO dto) {

        Invoice invoice = new Invoice();
        invoice.setItemName(dto.getItemName());
        invoice.setPrice(dto.getPrice());
        invoice.setQuantity(dto.getQuantity());

        // Call Python service
        String pythonUrl = "http://localhost:8000/calculate";

        Map<String, Object> request = Map.of(
                "price", dto.getPrice(),
                "quantity", dto.getQuantity()
        );

        Map response = restTemplate.postForObject(
                pythonUrl,
                request,
                Map.class
        );

        invoice.setSubtotal(((Number) response.get("subtotal")).doubleValue());
        invoice.setTax(((Number) response.get("tax")).doubleValue());
        invoice.setTotalAmount(((Number) response.get("total_amount")).doubleValue());

        Invoice saved = invoiceRepository.save(invoice);

        // Map to response DTO
        InvoiceResponseDTO responseDTO = new InvoiceResponseDTO();
        responseDTO.setId(saved.getId());
        responseDTO.setItemName(saved.getItemName());
        responseDTO.setPrice(saved.getPrice());
        responseDTO.setQuantity(saved.getQuantity());
        responseDTO.setSubtotal(saved.getSubtotal());
        responseDTO.setTax(saved.getTax());
        responseDTO.setTotalAmount(saved.getTotalAmount());

        return responseDTO;
    }

    public List<InvoiceResponseDTO> getAllInvoices() {
        return invoiceRepository.findAll()
                .stream()
                .map(invoice -> {
                    InvoiceResponseDTO dto = new InvoiceResponseDTO();
                    dto.setId(invoice.getId());
                    dto.setItemName(invoice.getItemName());
                    dto.setPrice(invoice.getPrice());
                    dto.setQuantity(invoice.getQuantity());
                    dto.setSubtotal(invoice.getSubtotal());
                    dto.setTax(invoice.getTax());
                    dto.setTotalAmount(invoice.getTotalAmount());
                    return dto;
                })
                .toList();
    }

    public Invoice getInvoiceById(Long id) {
        return invoiceRepository.findById(id)
                .orElseThrow(() -> new InvoiceNotFoundException(id));
    }

    public InvoiceResponseDTO updateInvoice(Long id, InvoiceRequestDTO dto) {

        // 1. Find existing invoice
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));

        // 2. Update editable fields
        invoice.setItemName(dto.getItemName());
        invoice.setPrice(dto.getPrice());
        invoice.setQuantity(dto.getQuantity());

        // 3. Call Python service again (recalculate)
        String pythonUrl = "http://localhost:8000/calculate";

        Map<String, Object> request = Map.of(
                "price", dto.getPrice(),
                "quantity", dto.getQuantity()
        );

        Map response = restTemplate.postForObject(
                pythonUrl,
                request,
                Map.class
        );

        invoice.setSubtotal(((Number) response.get("subtotal")).doubleValue());
        invoice.setTax(((Number) response.get("tax")).doubleValue());
        invoice.setTotalAmount(((Number) response.get("total_amount")).doubleValue());

        // 4. Save updated invoice
        Invoice updated = invoiceRepository.save(invoice);

        // 5. Map to Response DTO
        InvoiceResponseDTO responseDTO = new InvoiceResponseDTO();
        responseDTO.setId(updated.getId());
        responseDTO.setItemName(updated.getItemName());
        responseDTO.setPrice(updated.getPrice());
        responseDTO.setQuantity(updated.getQuantity());
        responseDTO.setSubtotal(updated.getSubtotal());
        responseDTO.setTax(updated.getTax());
        responseDTO.setTotalAmount(updated.getTotalAmount());

        return responseDTO;
    }

    public void deleteInvoice(Long id) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new InvoiceNotFoundException(id));
        invoiceRepository.delete(invoice);
    }
    public void deleteAllInvoices() {
        invoiceRepository.deleteAll();
    }
}
