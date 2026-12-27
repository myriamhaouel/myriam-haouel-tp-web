document.addEventListener("DOMContentLoaded", () => {
    // Données de conversion par catégorie
    const categories = {
        longueur: {
            units: {
                m: { label: "Mètre (m)", factor: 1 },
                km: { label: "Kilomètre (km)", factor: 1000 },
                cm: { label: "Centimètre (cm)", factor: 0.01 },
                mm: { label: "Millimètre (mm)", factor: 0.001 },
                mi: { label: "Mile (mi)", factor: 1609.344 },
                ft: { label: "Pied (ft)", factor: 0.3048 }
            },
            defaultFrom: "m",
            defaultTo: "km",
            note: ""
        },
        masse: {
            units: {
                kg: { label: "Kilogramme (kg)", factor: 1 },
                g: { label: "Gramme (g)", factor: 0.001 },
                mg: { label: "Milligramme (mg)", factor: 0.000001 },
                t: { label: "Tonne (t)", factor: 1000 },
                lb: { label: "Livre (lb)", factor: 0.45359237 },
                oz: { label: "Once (oz)", factor: 0.02834952 }
            },
            defaultFrom: "kg",
            defaultTo: "g",
            note: ""
        },
        temperature: {
            units: {
                C: { label: "Celsius (°C)" },
                F: { label: "Fahrenheit (°F)" },
                K: { label: "Kelvin (K)" }
            },
            defaultFrom: "C",
            defaultTo: "F",
            note: ""
        },
        devises: {
            // Taux indicatifs par rapport au Dinar Tunisien (TND)
            units: {
                TND: { label: "Dinar tunisien (TND)", factor: 1 },
                EUR: { label: "Euro (EUR)", factor: 3.38 },
                USD: { label: "Dollar américain (USD)", factor: 3.12 },
                GBP: { label: "Livre sterling (GBP)", factor: 3.95 }
            },
            defaultFrom: "EUR",
            defaultTo: "TND",
            note: "Taux de change indicatifs saisis dans le code JavaScript."
        }
    };

    const tabButtons = document.querySelectorAll(".tab-btn");
    const inputValue = document.getElementById("input-value");
    const fromSelect = document.getElementById("from-unit");
    const toSelect = document.getElementById("to-unit");
    const swapBtn = document.getElementById("swap-btn");
    const errorMsg = document.getElementById("error-msg");
    const resultOutput = document.getElementById("result-output");
    const rateNote = document.getElementById("rate-note");

    let currentCategory = "longueur";

    function populateUnits(categoryKey) {
        const category = categories[categoryKey];
        fromSelect.innerHTML = "";
        toSelect.innerHTML = "";

        Object.entries(category.units).forEach(([code, info]) => {
            const optionFrom = document.createElement("option");
            optionFrom.value = code;
            optionFrom.textContent = info.label;

            const optionTo = document.createElement("option");
            optionTo.value = code;
            optionTo.textContent = info.label;

            fromSelect.appendChild(optionFrom);
            toSelect.appendChild(optionTo);
        });

        fromSelect.value = category.defaultFrom;
        toSelect.value = category.defaultTo;
        rateNote.textContent = category.note;
    }

    function convertTemperature(value, fromUnit, toUnit) {
        if (fromUnit === toUnit) {
            return value;
        }

        // Conversion en Celsius d'abord
        let celsius = value;
        if (fromUnit === "F") {
            celsius = (value - 32) * (5 / 9);
        } else if (fromUnit === "K") {
            celsius = value - 273.15;
        }

        // Puis vers l'unité cible
        if (toUnit === "F") {
            return celsius * (9 / 5) + 32;
        }
        if (toUnit === "K") {
            return celsius + 273.15;
        }
        return celsius;
    }

    function formatResult(number) {
        return Number(number.toFixed(4)).toLocaleString("fr-FR", {
            maximumFractionDigits: 4
        });
    }

    function performConversion() {
        const rawValue = inputValue.value.trim().replace(",", ".");

        if (rawValue === "") {
            errorMsg.textContent = "Veuillez saisir une valeur à convertir.";
            resultOutput.textContent = "—";
            return;
        }

        const numericValue = Number(rawValue);
        if (Number.isNaN(numericValue) || !Number.isFinite(numericValue)) {
            errorMsg.textContent = "Erreur : veuillez entrer une valeur numérique valide.";
            resultOutput.textContent = "—";
            return;
        }

        const fromUnit = fromSelect.value;
        const toUnit = toSelect.value;

        errorMsg.textContent = "";
        let convertedValue = 0;

        if (currentCategory === "temperature") {
            convertedValue = convertTemperature(numericValue, fromUnit, toUnit);
        } else {
            const units = categories[currentCategory].units;
            const valueInBase = numericValue * units[fromUnit].factor;
            convertedValue = valueInBase / units[toUnit].factor;
        }

        const formattedInput = formatResult(numericValue);
        const formattedOutput = formatResult(convertedValue);
        resultOutput.textContent = `${formattedInput} ${fromUnit} = ${formattedOutput} ${toUnit}`;
    }

    // Changement de catégorie
    tabButtons.forEach((button) => {
        button.addEventListener("click", () => {
            tabButtons.forEach((btn) => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
            });
            button.classList.add("active");
            button.setAttribute("aria-selected", "true");

            currentCategory = button.dataset.category;
            populateUnits(currentCategory);
            performConversion();
        });
    });

    // Empêcher le rechargement de la page avec la touche Entrée
    document.getElementById("converter-form").addEventListener("submit", (event) => {
        event.preventDefault();
    });

    // Inversion des unités
    swapBtn.addEventListener("click", () => {
        const temp = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = temp;
        performConversion();
    });

    // Conversion dynamique
    inputValue.addEventListener("input", performConversion);
    fromSelect.addEventListener("change", performConversion);
    toSelect.addEventListener("change", performConversion);

    // Initialisation
    populateUnits(currentCategory);
});
