import { formatCurrency } from "./formatCurrency";

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

export function generateOrderInvoice(order) {
  if (!order || !order.id || !Array.isArray(order.items)) {
    window.alert("Unable to generate this invoice.");
    return;
  }

  const invoiceWindow = window.open("", "_blank", "width=900,height=750");

  if (!invoiceWindow) {
    window.alert("Please allow pop-ups to print or save your invoice.");
    return;
  }

  const customer = order.customer || {};

  const itemsHTML = order.items
    .map(
      (item) => `
      <tr>
        <td>${escapeHTML(item.title)}</td>
        <td>${Number(item.quantity) || 0}</td>
        <td>${escapeHTML(formatCurrency(Number(item.price) || 0))}</td>
        <td>${escapeHTML(formatCurrency(Number(item.itemTotal) || 0))}</td>
      </tr>
    `,
    )
    .join("");

  const date = new Date(order.createdAt);

  const formattedDate = Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      });

  const subtotal = Number(order.totals?.subtotal) || 0;
  const tax = Number(order.totals?.tax) || 0;
  const shipping = Number(order.totals?.shipping) || 0;
  const total = Number(order.totals?.total) || 0;

  const invoiceHTML = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <title>Invoice ${escapeHTML(order.id)}</title>

        <style>
          * {
            box-sizing: border-box;
          }

          body {
            max-width: 850px;
            margin: 0 auto;
            padding: 40px 25px;
            color: #24342d;
            background: #ffffff;
            font-family: Arial, sans-serif;
          }

          .top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 20px;
            padding-bottom: 25px;
            border-bottom: 2px solid #183d32;
          }

          .brand {
            color: #183d32;
            font-size: 27px;
            font-weight: 800;
          }

          .brand span {
            color: #8fae52;
          }

          .top small {
            display: block;
            margin-top: 7px;
            color: #7b847e;
          }

          h1 {
            margin: 30px 0 10px;
            font-size: 27px;
          }

          .muted {
            color: #77817a;
            font-size: 13px;
          }

          .details {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 25px;
            margin: 30px 0;
          }

          .details h3 {
            margin-bottom: 10px;
            font-size: 13px;
          }

          .details p {
            margin: 5px 0;
            font-size: 12px;
            line-height: 1.6;
            overflow-wrap: anywhere;
          }

          table {
            width: 100%;
            margin-top: 25px;
            border-collapse: collapse;
          }

          th, td {
            padding: 13px 9px;
            border-bottom: 1px solid #e8ebe5;
            text-align: left;
            font-size: 12px;
          }

          th {
            background: #f2f3ed;
            color: #183d32;
          }

          td:nth-child(n + 2),
          th:nth-child(n + 2) {
            text-align: right;
          }

          .totals {
            width: 300px;
            max-width: 100%;
            margin: 25px 0 0 auto;
          }

          .total-row {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            padding: 8px 0;
            font-size: 12px;
          }

          .grand-total {
            margin-top: 8px;
            padding-top: 14px;
            border-top: 2px solid #183d32;
            color: #183d32;
            font-size: 17px;
            font-weight: 800;
          }

          .footer {
            margin-top: 45px;
            padding-top: 18px;
            border-top: 1px solid #e8ebe5;
            color: #77817a;
            font-size: 11px;
            line-height: 1.7;
            text-align: center;
          }

          .print-button {
            margin-top: 25px;
            padding: 12px 20px;
            border: 0;
            border-radius: 6px;
            background: #183d32;
            color: white;
            font-weight: 700;
            cursor: pointer;
          }

          @media (max-width: 550px) {
            body {
              padding: 22px 13px;
            }

            .top {
              flex-direction: column;
            }

            .details {
              grid-template-columns: 1fr;
            }

            table {
              font-size: 10px;
            }

            th, td {
              padding: 9px 5px;
              font-size: 10px;
            }
          }

          @media print {
            body {
              padding: 0;
            }

            .print-button {
              display: none;
            }

            @page {
              margin: 16mm;
            }
          }
        </style>
      </head>

      <body>
        <header class="top">
          <div>
            <div class="brand">NOVA<span>.</span></div>
            <small>MARKET · ORDER INVOICE</small>
          </div>

          <div>
            <strong>Invoice</strong>
            <p class="muted">${escapeHTML(order.id)}</p>
            <p class="muted">${escapeHTML(formattedDate)}</p>
          </div>
        </header>

        <h1>Order Invoice</h1>
        <p class="muted">Thank you for shopping with NOVA MARKET.</p>

        <section class="details">
          <div>
            <h3>Customer Details</h3>
            <p>${escapeHTML(customer.fullName)}</p>
            <p>${escapeHTML(customer.email)}</p>
            <p>${escapeHTML(customer.phone)}</p>
          </div>

          <div>
            <h3>Delivery Address</h3>
            <p>${escapeHTML(customer.address)}</p>
            <p>
              ${escapeHTML(customer.city)},
              ${escapeHTML(customer.postalCode)}
            </p>
          </div>
        </section>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Unit Price</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            ${itemsHTML}
          </tbody>
        </table>

        <section class="totals">
          <div class="total-row">
            <span>Subtotal</span>
            <strong>${escapeHTML(formatCurrency(subtotal))}</strong>
          </div>

          <div class="total-row">
            <span>Tax</span>
            <strong>${escapeHTML(formatCurrency(tax))}</strong>
          </div>

          <div class="total-row">
            <span>Shipping</span>
            <strong>
              ${shipping === 0 ? "FREE" : escapeHTML(formatCurrency(shipping))}
            </strong>
          </div>

          <div class="total-row grand-total">
            <span>Grand Total</span>
            <strong>${escapeHTML(formatCurrency(total))}</strong>
          </div>
        </section>

        <p class="muted" style="margin-top: 20px;">
          Payment: ${escapeHTML(order.paymentMethod)}
          · ${escapeHTML(order.paymentStatus)}
        </p>

        <footer class="footer">
          <strong>NOVA MARKET</strong><br />
          This invoice is generated by the demonstration storefront.
          No real payment or shipping transaction is represented.
        </footer>

        <button class="print-button" onclick="window.print()">
          Print / Save as PDF
        </button>
      </body>
    </html>
  `;

  invoiceWindow.document.open();
  invoiceWindow.document.write(invoiceHTML);
  invoiceWindow.document.close();
  invoiceWindow.focus();
}
