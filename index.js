const currencyFirstEl = document.getElementById("currency-first");
const worthFirstEl = document.getElementById("worth-first");
const currencySecondEl = document.getElementById("currency-second");
const worthSecondEl = document.getElementById("worth-second");
const exchangeRateEl = document.getElementById("exchange-rate");

// Initialize on page load
updateRate();

function updateRate() {
    const fromCurrency = currencyFirstEl.value.toLowerCase();
    const toCurrency = currencySecondEl.value.toLowerCase();
    
    fetch(
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`
    )
        .then((res) => res.json())
        .then((data) => {
            const rate = data[fromCurrency][toCurrency];
            console.log(rate);
            
            exchangeRateEl.innerText = `1 ${currencyFirstEl.value} = ${rate + " " + currencySecondEl.value}`;
            
            worthSecondEl.value = (worthFirstEl.value * rate).toFixed(2);
        })
        .catch((error) => {
            console.error('Error:', error);
            exchangeRateEl.innerText = `Error loading rates`;
        });
}

// Event listeners
currencyFirstEl.addEventListener("change", updateRate);
currencySecondEl.addEventListener("change", updateRate);
worthFirstEl.addEventListener("input", updateRate);