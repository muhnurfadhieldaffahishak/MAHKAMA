document.addEventListener("DOMContentLoaded", () => {
  const history = JSON.parse(localStorage.getItem("history") || "[]");
  if (history.length > 0) {
    const lastOrder = history[0];
    document.getElementById("totalBayar").innerText =
      "Rp " + (lastOrder.totalPrice * 0.5).toLocaleString();
  }
});
