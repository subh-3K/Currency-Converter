
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("#btn");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector("#msg");

// Populate currency dropdowns
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOpt = document.createElement("option");
        newOpt.innerText = currCode;
        newOpt.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            newOpt.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOpt.selected = "selected";
        }
        select.append(newOpt);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Update flag function
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

// Button click for conversion
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if (amtval === "" || amtval < 1) {
        amtval = 1;
        amount.value = "1";
    }

    const base = fromcurr.value;
    const target = tocurr.value;

    const url = `https://api.freecurrencyapi.com/v1/latest?apikey=${apiKey}&base_currency=${base}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data && data.data && data.data[target]) {
            const rate = data.data[target];
            const finalAmount = amtval * rate;
            msg.innerText = `${amtval} ${base} = ${finalAmount.toFixed(2)} ${target}`;
        } else {
            msg.innerText = "Could not retrieve conversion rate. Please try again.";
            console.error("Unexpected API response:", data);
        }
    } catch (error) {
        msg.innerText = "Something went wrong. Please try again later.";
        console.error("Currency conversion error:", error);
    }
});

