import ReactDOM from "react-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { deleteAllInvoices } from "../api/invoiceApi";


function BillModal({ invoices, onClose }) {
  if (!invoices || invoices.length === 0) {
    return ReactDOM.createPortal(
        <div style={overlayStyle}>
        <div style={modalStyle}>
            <p>No invoices available</p>
            <button onClick={onClose}>Close</button>
        </div>
        </div>,
        document.body
    );
    }

    const total = invoices.reduce(
    (sum, inv) => sum + inv.totalAmount,
    0
    );
  
    
  return ReactDOM.createPortal(
  <div style={overlayStyle}>
    <div style={modalStyle} className="modal-table">

      <div
        id="bill-content"
        style={{
        background: "#ffffff",
        color: "#000000",
        padding: "20px",
        width: "360px",
        boxSizing: "border-box"
      }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "16px" }}>
          Bill Summary
        </h2>

        <table
  width="100%"
  style={{
    borderCollapse: "collapse",
    marginTop: "8px"
  }}
>
  <thead>
    <tr>
      <th
        style={{
          textAlign: "left",
          fontSize: "14px",
          color: "#000",
          paddingBottom: "6px"
        }}
      >
        Item
      </th>
      <th
        style={{
          textAlign: "right",
          fontSize: "14px",
          color: "#000",
          paddingBottom: "6px"
        }}
      >
        Final Price
      </th>
    </tr>
  </thead>

  <tbody>
    {invoices.map(inv => (
      <tr key={inv.id}>
        <td
          style={{
            fontSize: "13px",
            color: "#000",
            padding: "4px 0"
          }}
        >
          {inv.itemName}
        </td>
        <td
          style={{
            fontSize: "13px",
            color: "#000",
            textAlign: "right",
            padding: "4px 0"
          }}
        >
          {inv.totalAmount}
        </td>
      </tr>
    ))}
  </tbody>
</table>

        <hr style={{ margin: "16px 0" }} />

        <h3 style={{ textAlign: "right" }}>
          Total: {total}
        </h3>
      </div>

      <div className="bill-actions" style={{ marginTop: "12px", textAlign: "center" }}>
        <button onClick={onClose}>Close</button>
      </div>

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
  width: "400px"
};

export default BillModal;
