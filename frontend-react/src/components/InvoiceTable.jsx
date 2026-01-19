function InvoiceTable({ invoices, onEdit, onDelete }) {
  return (
    <div className="table-div">
    <table border="1" cellPadding="8" cellSpacing="0">
      <thead>
        <tr>
          <th>Item</th>
          <th>Price</th>
          <th>Qty</th>
          <th>Subtotal</th>
          <th>Tax</th>
          <th>Total</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {invoices.map((inv) => (
          <tr key={inv.id}>
            <td>{inv.itemName}</td>
            <td>{inv.price}</td>
            <td>{inv.quantity}</td>
            <td>{inv.subtotal}</td>
            <td>{inv.tax}</td>
            <td>{inv.totalAmount}</td>
            <td> <button onClick={() => onEdit(inv)}>Update</button> 
                <button onClick={() => onDelete(inv.id)}>Delete</button> 
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

export default InvoiceTable;
