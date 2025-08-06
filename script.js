const menu = [
  {
    name: "Desain Spanduk & Baliho",
    qty: 0,
    isBySize: false,
    excludeFromTotal: true,
  },
  { name: "Spanduk /1m", price: 22000, qty: 0, isBySize: false },
  { name: "Banner Roll Up", price: 150000, qty: 0, isBySize: false },
  { name: "X,Y Banner (1 Set)", price: 135000, qty: 0, isBySize: false },
  {
    name: "Kartu Nama 1 BOX (100 Lembar)",
    price: 45000,
    qty: 0,
    isBySize: false,
  },
  { name: "Stiker A3", price: 12000, qty: 0, isBySize: false },
  { name: "Cetak Brosur (100 lembar)", price: 80000, qty: 0, isBySize: false },
  { name: "Poster A3", price: 15000, qty: 0, isBySize: false },
  { name: "Nota NCR (50 set)", price: 50000, qty: 0, isBySize: false },
  { name: "Kalender", price: 50000, qty: 0, isBySize: false },
  { name: "ID Card 1 Sisi", price: 20000, qty: 0, isBySize: false },
  { name: "ID Card 2 Sisi", price: 25000, qty: 0, isBySize: false },
  { name: "Name Tag Resin Magnet", price: 45000, qty: 0, isBySize: false },
  { name: "Name Tag Resin Peniti", price: 35000, qty: 0, isBySize: false },
];

function renderOrders() {
  const container = document.getElementById("orderList");
  container.innerHTML = "";
  let totalItems = 0;
  let totalPrice = 0;

  menu.forEach((item, index) => {
    let itemTotal = 0;
    if (item.excludeFromTotal) {
      itemTotal = 0;
    } else if (item.isBySize) {
      itemTotal = item.qty * item.panjang * item.lebar * item.pricePerM2;
    } else {
      itemTotal = item.qty * item.price;
    }

    totalItems += item.qty;
    totalPrice += itemTotal;

    if (item.isBySize) {
      container.innerHTML += `
        <div class="order-card">
          <div class="info">
            <strong>${item.name}</strong><br>
            Harga: Rp. ${item.pricePerM2.toLocaleString()} /m²
            <div class="input-ukuran">
              <label>Panjang (m):</label>
              <input type="number" value="${
                item.panjang
              }" min="0.1" step="0.1" onchange="updateUkuran(${index}, 'panjang', this.value)">
              <label>Lebar (m):</label>
              <input type="number" value="${
                item.lebar
              }" min="0.1" step="0.1" onchange="updateUkuran(${index}, 'lebar', this.value)">
            </div>
            <div class="qty">
              <button onclick="updateQty(${index}, -1)">-</button>
              ${item.qty}
              <button onclick="updateQty(${index}, 1)">+</button>
            </div>
          </div>
        </div>
      `;
    } else {
      container.innerHTML += `
    <div class="order-card">
      <div class="info">
        <strong style="display: block; margin-bottom: 5px;">${
          item.name
        }</strong>
        <span style="display: block; margin-bottom: 10px;">
          ${item.price ? "Rp. " + item.price.toLocaleString() : ""}
        </span>
        ${
          item.excludeFromTotal
            ? "<div><em>Belum termasuk dalam total harga</em></div>"
            : ""
        }
        <div class="qty">
          <button onclick="updateQty(${index}, -1)">-</button>
          ${item.qty}
          <button onclick="updateQty(${index}, 1)">+</button>
        </div>
      </div>
    </div>
  `;
    }
  });

  document.getElementById("totalItems").innerText = totalItems;
  document.getElementById("totalPrice").innerText = totalPrice.toLocaleString();

  updateReviewList(); // <--- Ini tambahan
}

function updateReviewList() {
  const list = document.getElementById("reviewList");
  if (!list) return;

  list.innerHTML = "";

  menu.forEach((item) => {
    if (item.qty > 0) {
      const li = document.createElement("li");
      if (item.isBySize) {
        li.textContent = `${item.name} — ${item.qty} x (${
          item.panjang || 1
        }m x ${item.lebar || 1}m)`;
      } else {
        li.textContent = `${item.name} — ${
          item.qty
        } x Rp ${item.price.toLocaleString()}`;
      }
      list.appendChild(li);
    }
  });
}

function updateQty(index, change) {
  menu[index].qty += change;
  if (menu[index].qty < 0) menu[index].qty = 0;
  renderOrders();
}

function updateUkuran(index, field, value) {
  menu[index][field] = parseFloat(value);
  renderOrders();
}

function formatNomorTelepon(nomor) {
  nomor = nomor.replace(/[^0-9]/g, "");
  if (nomor.startsWith("0")) {
    nomor = "62" + nomor.slice(1);
  }
  return nomor;
}

function checkout() {
  alert("Harus melakukan pembayaran utama 50% terlebih dahulu");

  const atasNama = document.querySelector(".order-info input").value.trim();
  const catatanUkuran = document
    .querySelector(".order-info textarea")
    .value.trim();
  const noTeleponInput = document.getElementById("noTelepon");
  let noTelepon = noTeleponInput ? noTeleponInput.value.trim() : "";
  const fileInput = document.getElementById("fileDesain");
  let fileInfo = "Belum ada file desain";

  if (fileInput && fileInput.files.length > 0) {
    fileInfo = fileInput.files[0].name;
  }

  if (!atasNama) return alert("Silakan isi nama terlebih dahulu.");
  if (!noTelepon) return alert("Silakan isi nomor telepon Anda.");

  noTelepon = formatNomorTelepon(noTelepon);

  const items = menu.filter((item) => item.qty > 0);
  if (items.length === 0) return alert("Belum ada pesanan yang dipilih.");

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => {
    if (item.excludeFromTotal) return sum;
    if (item.isBySize) {
      return sum + item.qty * item.panjang * item.lebar * item.pricePerM2;
    } else {
      return sum + item.qty * item.price;
    }
  }, 0);

  const history = JSON.parse(localStorage.getItem("history") || "[]");

  history.unshift({
    nama: atasNama,
    catatan: catatanUkuran,
    waktu: new Date().toLocaleString(),
    noTelepon: noTelepon,
    totalItems,
    totalPrice,
    items,
    file: fileInfo,
  });

  localStorage.setItem("history", JSON.stringify(history));

  const noWA = "6282194458200";
  let pesan = `Halo, ada pesanan baru dari ${atasNama}%0A`;
  pesan += `Nomor Telepon: ${noTelepon}%0A`;
  pesan += `Catatan Ukuran: ${catatanUkuran || "-"}%0A`;
  pesan += `File Desain: ${fileInfo}%0A`;
  pesan += `Total Item: ${totalItems}%0ATotal Harga: Rp ${totalPrice.toLocaleString()}%0A%0A`;
  pesan += `Detail Pesanan:%0A`;
  items.forEach((item) => {
    if (item.isBySize) {
      pesan += `- ${item.name} x${item.qty} (${item.panjang}m x ${item.lebar}m)%0A`;
    } else {
      pesan += `- ${item.name} x${item.qty}%0A`;
    }
  });

  const linkWA = `https://wa.me/${noWA}?text=${pesan}`;
  window.open(linkWA, "_blank");

  menu.forEach((item) => {
    item.qty = 0;
    if (item.isBySize) {
      item.panjang = 1;
      item.lebar = 1;
    }
  });

  document.querySelector(".order-info input").value = "";
  document.querySelector(".order-info textarea").value = "";
  if (noTeleponInput) noTeleponInput.value = "";
  if (fileInput) fileInput.value = "";

  renderOrders();
  showHistory();

  alert("Pesanan berhasil disimpan dan dikirim ke WhatsApp!");
  window.location.href = "pembayaran.html";
}

document.addEventListener("DOMContentLoaded", () => {
  renderOrders();
  showHistory();
});
