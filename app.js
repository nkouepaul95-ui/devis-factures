
const newInvoiceBtn = document.getElementById("newInvoiceBtn");
const emptyNewInvoiceBtn = document.getElementById("emptyNewInvoiceBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelBtn = document.getElementById("cancelBtn");

const invoiceModal = document.getElementById("invoiceModal");
const invoiceForm = document.getElementById("invoiceForm");
const invoiceList = document.getElementById("invoiceList");

const totalInvoices = document.getElementById("totalInvoices");
const totalAmount = document.getElementById("totalAmount");
const pendingInvoices = document.getElementById("pendingInvoices");

const clientName = document.getElementById("clientName");
const invoiceAmount = document.getElementById("invoiceAmount");
const invoiceDate = document.getElementById("invoiceDate");
const invoiceStatus = document.getElementById("invoiceStatus");

let invoices = [];

/** @param {number} amount */
function formatMoney(amount) {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}

function openModal() {
  invoiceModal.classList.add("show");
}

function closeModal() {
  invoiceModal.classList.remove("show");
}

newInvoiceBtn.addEventListener("click", openModal);
emptyNewInvoiceBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
cancelBtn.addEventListener("click", closeModal);

invoiceModal.addEventListener("click", function(event) {
  if (event.target === invoiceModal) {
    closeModal();
  }
});

invoiceDate.value = new Date().toISOString().split("T")[0];

invoiceForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const client = clientName.value.trim();
  const amount = Number(invoiceAmount.value);
  const date = invoiceDate.value;
  const status = invoiceStatus.value;

  if (!client || !Number.isFinite(amount) || amount <= 0 || !date) {
    alert("Vérifie les informations de la facture.");
    return;
  }

  const invoice = {
    id: Date.now(),
    number: "FAC-" + String(invoices.length + 1).padStart(3, "0"),
    client: client,
    amount: amount,
    date: date,
    status: status
  };

  invoices.unshift(invoice);

  updateDashboard();
  invoiceForm.reset();
  invoiceDate.value = new Date().toISOString().split("T")[0];
  closeModal();

  alert("Facture enregistrée avec succès !");
});

function updateDashboard() {
  totalInvoices.textContent = invoices.length;

  const sum = invoices.reduce(function(total, invoice) {
    return total + invoice.amount;
  }, 0);

  totalAmount.textContent = formatMoney(sum);

  const pending = invoices.filter(function(invoice) {
    return invoice.status === "En attente";
  }).length;

  pendingInvoices.textContent = pending;

  if (invoices.length === 0) {
    invoiceList.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">
          <div class="empty-icon">▤</div>
          <strong>Aucune facture pour le moment</strong>
          <p>Créez votre première facture pour commencer.</p>
          <button class="primary-btn" id="emptyNewInvoiceBtn">Créer une facture</button>
        </td>
      </tr>
    `;

    document.getElementById("emptyNewInvoiceBtn")
      .addEventListener("click", openModal);

    return;
  }

  invoiceList.innerHTML = invoices.map(function(invoice) {
    const statusClass = invoice.status === "Payée" ? "paid" : "pending";

    return `
      <tr>
        <td><strong>${invoice.number}</strong></td>
        <td>${escapeHTML(invoice.client)}</td>
        <td>${invoice.date}</td>
        <td><strong>${formatMoney(invoice.amount)}</strong></td>
        <td><span class="status ${statusClass}">${invoice.status}</span></td>
      </tr>
    `;
  }).join("");
}

/** @param {string} value */
function escapeHTML(value) {
  return value.replace(/[&<>"']/g, function(/** @type {string} */ character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}

document.querySelectorAll(".nav-link").forEach(function(link) {
  link.addEventListener("click", function(event) {
    event.preventDefault();

    document.querySelectorAll(".nav-link").forEach(function(item) {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

document.getElementById("viewAllBtn").addEventListener("click", function() {
  document.querySelector('[data-page="invoices"]').click();
  document.querySelector(".invoice-section").scrollIntoView({
    behavior: "smooth"
  });
});

updateDashboard();
