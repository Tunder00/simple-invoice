import { useState } from "react";
import ReactDOM from "react-dom";
import { updateInvoice } from "../api/invoiceApi";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { deleteAllInvoices } from "../api/invoiceApi";

function InvoiceEditModal({ invoice, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    itemName: invoice.itemName,
    price: invoice.price,
    quantity: invoice.quantity
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateInvoice(invoice.id, {
        itemName: formData.itemName,
        price: Number(formData.price),
        quantity: Number(formData.quantity)
      });

      onSuccess();
      onClose();
    } catch (err) {
      alert("Failed to update invoice");
      console.error(err);
    }
  };

  return ReactDOM.createPortal(
    <div style={overlayStyle}>
      <div style={modalStyle} className="background-div">
        <h3>Edit Invoice</h3>

        <form onSubmit={handleSubmit}>
          <input
            name="itemName"
            value={formData.itemName}
            onChange={handleChange}
            required
          />
          <br />

          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
          />
          <br />

          <input
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleChange}
            required
          />
          <br />

          <button type="submit">Update</button>{" "}
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const modalStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "5px",
  width: "300px"
};

export default InvoiceEditModal;
