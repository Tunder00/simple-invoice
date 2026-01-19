import { useState } from "react";
import { createInvoice } from "../api/invoiceApi";

function InvoiceForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    itemName: "",
    price: "",
    quantity: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await createInvoice({
        itemName: formData.itemName,
        price: Number(formData.price),
        quantity: Number(formData.quantity)
      });

      setFormData({ itemName: "", price: "", quantity: "" });
      onSuccess(); // refresh list
    } catch (err) {
      setError("Failed to create invoice");
    console.error(err.response?.data || err.message);
  setError(err.response?.data?.message || "Failed to create invoice");
    }
  };

  return (
    <div className="form-div">
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>Create Invoice</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        name="itemName"
        placeholder="Item Name"
        value={formData.itemName}
        onChange={handleChange}
        required autoComplete="off"
      />
      <br />

      <input
        name="price"
        type="number"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        required
      />
      <br />

      <input
        name="quantity"
        type="number"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
        required
      />
      <br />

      <button type="submit">Save Invoice</button>
    </form>
    </div>
  );
}

export default InvoiceForm;
