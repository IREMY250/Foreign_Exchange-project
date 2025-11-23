list_endpoints = `https://api.frankfurter.dev/v1/currencies`;

const Select1 = document.getElementById("from");
const Select2 = document.getElementById("to");
const resultdisplay = document.getElementById("result");

async function convert(from, to, amount) {
  const converted = await fetch(
    `https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`
  );
  const data = await converted.json();
  const convertedAmount = (amount * data.rates[to]).toFixed(2);
  return convertedAmount;
}

document.getElementById("submit").onclick = async function () {
  const from = Select1.value;
  const to = Select2.value;
  const amount = document.getElementById("amount").value;
  const result = await convert(from, to, amount);
  resultdisplay.textContent = result;
};

async function fetchCurrencies() {
  const list_currencies = await fetch(list_endpoints);
  const data = await list_currencies.json();

  for (const [code, name] of Object.entries(data)) {
    const option1 = new Option(name, code);
    const option2 = new Option(name, code);

    Select1.add(option1);
    Select2.add(option2);
  }
}

fetchCurrencies();
