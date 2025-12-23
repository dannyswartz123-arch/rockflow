let balance = 100;

function updateValue() {
  let change = (Math.random() * 3 - 1.5);
  balance += balance * (change / 100);

  document.getElementById("balance").innerText =
    "$" + balance.toFixed(2);

  let changeEl = document.getElementById("change");
  changeEl.innerText = change.toFixed(2) + "%";
  changeEl.className = change >= 0 ? "up" : "down";
}
