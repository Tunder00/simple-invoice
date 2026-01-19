import { useEffect, useState } from "react";
import { getInvoices, deleteInvoice } from "../api/invoiceApi";
import InvoiceTable from "../components/InvoiceTable";
import InvoiceForm from "../components/InvoiceForm";
import InvoiceEditModal from "../components/InvoiceEditModal";
import BillModal from "../components/BillModal";
import { deleteAllInvoices } from "../api/invoiceApi";



function InvoiceList() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [showBill, setShowBill] = useState(false);


  const fetchInvoices = async () => {
    try {
      const response = await getInvoices();
      setInvoices(response.data);
    } catch {
      setError("Failed to load invoices");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this invoice?")) {
    return;
  }


  try {
    await deleteInvoice(id);
    fetchInvoices(); // refresh list
  } catch (err) {
    alert("Failed to delete invoice");
    console.error(err);
  }
};

  const handleEdit = (invoice) => {
  setEditingInvoice(invoice);
  };

  useEffect(() => {
    fetchInvoices();
  }, []);
  const handleDeleteAll = async () => {
    if (!window.confirm("Delete ALL invoices? This cannot be undone.")) return;

    try {
      await deleteAllInvoices();
      fetchInvoices(); // refresh table
    } catch (err) {
      alert("Failed to delete all invoices");
      console.error(err);
    }
  };
  return (
    <div>
      <InvoiceForm onSuccess={fetchInvoices} />
    <div className="inv-cls">
      <h2>Invoice</h2>
      <button
        onClick={() => setShowBill(true)}
        disabled={loading || invoices.length === 0}
      >
      Create Bill
      </button>
      <button
  onClick={handleDeleteAll}
      style={{ marginBottom: "10px", background: "red", color: "white" }}
    >
      Delete All Entry
    </button>
    </div>
    {showBill && (
      <BillModal
        invoices={invoices}
        onClose={() => setShowBill(false)}
      />
    )}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
          <>
            <InvoiceTable
              invoices={invoices}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

            {editingInvoice && (
              <InvoiceEditModal
                invoice={editingInvoice}
                onClose={() => setEditingInvoice(null)}
                onSuccess={fetchInvoices}
              />
            )}
          </>
        )}
    </div>
  );
}

export default InvoiceList;
