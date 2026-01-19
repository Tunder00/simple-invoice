from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Invoice Analytics Service")

class InvoiceInput(BaseModel):
    price: float
    quantity: int

@app.post("/calculate")
def calculate_invoice(data: InvoiceInput):
    tax_rate = 0.18  # 18% GST
    subtotal = data.price * data.quantity
    tax = subtotal * tax_rate
    total = subtotal + tax

    return {
        "subtotal": subtotal,
        "tax": tax,
        "total_amount": total
    }