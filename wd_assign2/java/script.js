// =========================
// FOODFINDER - MASTER SCRIPT
// =========================


// =========================
// BILL CALCULATOR
// =========================
function calculateBill() {
    const groupSize = Number(document.getElementById("groupSize").value);
    const price = Number(document.getElementById("priceRange").value);

    const result = document.getElementById("billResult");

    if (!groupSize || groupSize <= 0 || !price || price <= 0) {
        result.innerText = "Enter valid numbers.";
        return;
    }

    const total = groupSize * price;
    result.innerText = "Estimated Total: $" + total.toFixed(2);
}


// =========================
// RESTAURANT DATA (CENTRAL SYSTEM)
// =========================
const restaurantData = {
    "La Pasta House": { deposit: 20, diet: "none", budget: "medium" },
    "Kazumi's": { deposit: 25, diet: "none", budget: "high" },
    "Spice Garden": { deposit: 15, diet: "none", budget: "medium" },
    "Green Delight": { deposit: 10, diet: "vegan", budget: "low" },
    "Papou's Greek Home": { deposit: 30, diet: "none", budget: "high" },
    "Fiesta Grill": { deposit: 12, diet: "none", budget: "low" }
};


// =========================
// DEPOSIT UPDATE (RESERVATION PAGE)
// =========================
const restaurantSelect = document.getElementById("restaurantSelect");

if (restaurantSelect) {
    restaurantSelect.addEventListener("change", () => {
        const depositBox = document.getElementById("deposit");
        const selected = restaurantSelect.value;

        if (restaurantData[selected]) {
            depositBox.value = "$" + restaurantData[selected].deposit;
        } else {
            depositBox.value = "";
        }
    });
}


// =========================
// PAYMENT METHOD TOGGLE
// =========================
const paymentMethod = document.getElementById("paymentMethod");

if (paymentMethod) {
    paymentMethod.addEventListener("change", () => {
        const voucher = document.getElementById("voucherSection");
        const card = document.getElementById("cardSection");

        if (paymentMethod.value === "voucher") {
            voucher.style.display = "block";
            card.style.display = "none";
        } else if (paymentMethod.value === "online") {
            voucher.style.display = "none";
            card.style.display = "block";
        } else {
            voucher.style.display = "none";
            card.style.display = "none";
        }
    });
}


// =========================
// SAME EMAIL AUTO FILL
// =========================
const sameEmail = document.getElementById("sameEmail");

if (sameEmail) {
    sameEmail.addEventListener("change", () => {
        const email = document.getElementById("reservationEmail");
        const billing = document.getElementById("billingEmail");

        if (sameEmail.checked) {
            billing.value = email.value;
            billing.disabled = true;
        } else {
            billing.disabled = false;
            billing.value = "";
        }
    });
}


// =========================
// REGISTER VALIDATION
// =========================
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const errorBox = document.getElementById("registerError");

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirm = document.getElementById("confirmPassword").value;
        const gender = document.querySelector('input[name="gender"]:checked');

        const userRegex = /^[A-Za-z0-9_]{5,}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{8,15}$/;
        const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{10,}$/;

        let error = "";

        if (!userRegex.test(username)) error = "Invalid username (5+ chars, letters/numbers/_).";
        else if (!emailRegex.test(email)) error = "Invalid email.";
        else if (!phoneRegex.test(phone)) error = "Phone must be 8–15 digits.";
        else if (!passRegex.test(password)) error = "Weak password.";
        else if (password !== confirm) error = "Passwords do not match.";
        else if (!gender) error = "Select gender.";

        if (error) {
            errorBox.innerText = error;
        } else {
            errorBox.innerText = "Registration successful!";
            registerForm.reset();
        }
    });
}


// =========================
// RESERVATION VALIDATION
// =========================
const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const errorBox = document.getElementById("reservationError");

        const email = document.getElementById("reservationEmail").value.trim();
        const phone = document.getElementById("reservationPhone").value.trim();
        const date = document.getElementById("reservationDate").value;
        const people = Number(document.getElementById("people").value);
        const restaurant = document.getElementById("restaurantSelect").value;
        const payment = document.getElementById("paymentMethod").value;

        const voucher = document.getElementById("voucherCode").value.trim();
        const card = document.getElementById("cardNumber").value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10,}$/;

        const today = new Date().toISOString().split("T")[0];

        let error = "";

        if (!emailRegex.test(email)) error = "Invalid email.";
        else if (!phoneRegex.test(phone)) error = "Phone must be 10+ digits.";
        else if (!restaurant) error = "Select restaurant.";
        else if (!date || date < today) error = "Date cannot be past.";
        else if (!people || people <= 0) error = "People must be > 0.";
        else if (!payment) error = "Select payment method.";
        else if (payment === "voucher" && voucher.length !== 12) error = "Voucher must be 12 digits.";
        else if (payment === "online" && !(card.length === 15 || card.length === 16))
            error = "Card must be 15 or 16 digits.";

        if (error) {
            errorBox.innerText = error;
        } else {
            errorBox.innerText = "Reservation successful!";
            reservationForm.reset();
        }
    });
}


// =========================
// RECOMMENDATION SYSTEM (IMPROVED SCORING)
// =========================
function recommendRestaurant() {
    const diet = document.getElementById("diet").value;
    const budget = document.getElementById("budget").value;
    const purpose = document.getElementById("purpose").value;

    let output = "";

    for (let name in restaurantData) {
        let score = 0;
        let r = restaurantData[name];

        if (diet === "vegan" && r.diet === "vegan") score += 4;
        if (diet === "none") score += 1;

        if (budget === r.budget) score += 3;

        if (purpose === "family" && r.budget !== "high") score += 1;
        if (purpose === "date" && r.budget === "high") score += 2;
        if (purpose === "business") score += 1;

        if (score >= 3) {
            output += `<p><strong>${name}</strong> — Match Score: ${score}</p>`;
        }
    }

    document.getElementById("recommendationResult").innerHTML =
        output || "<p>No matches found.</p>";
}