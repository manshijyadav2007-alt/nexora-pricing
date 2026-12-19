
/* ==========================================
   NEXORA — INTERACTIVE PRICING
========================================== */


/* GET ELEMENTS */

const monthlyButton =
    document.getElementById("monthly");

const yearlyButton =
    document.getElementById("yearly");

const prices =
    document.querySelectorAll(".price");

const priceUnits =
    document.querySelectorAll(".price-unit");

const planButtons =
    document.querySelectorAll(".plan-button");

const notification =
    document.getElementById("notification");


/* BILLING STATE */

let currentPeriod = "monthly";

let notificationTimer;


/* ==========================================
   MONTHLY / YEARLY TOGGLE
========================================== */

function setPeriod(period) {

    if (
        period !== "monthly" &&
        period !== "yearly"
    ) {
        return;
    }

    currentPeriod = period;


    /* UPDATE PRICES */

    prices.forEach(function(price) {

        price.style.opacity = "0";

        window.setTimeout(function() {

            price.textContent =
                price.dataset[period];

            price.style.opacity = "1";

        }, 120);

    });


    /* UPDATE BILLING LABELS */

    priceUnits.forEach(function(unit) {

        unit.textContent =
            period === "monthly"
                ? "per month"
                : "per year";

    });


    /* UPDATE ACTIVE BUTTON */

    monthlyButton.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active",
        period === "yearly"
    );


    /* UPDATE ACCESSIBILITY */

    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );

}


/* ==========================================
   BILLING EVENTS
========================================== */

monthlyButton.addEventListener(
    "click",
    function() {

        setPeriod("monthly");

    }
);


yearlyButton.addEventListener(
    "click",
    function() {

        setPeriod("yearly");

    }
);


/* DEFAULT BILLING */

setPeriod("monthly");


/* ==========================================
   NOTIFICATION SYSTEM
========================================== */

function showNotification(message) {

    notification.textContent = message;

    notification.classList.add("show");

    window.clearTimeout(notificationTimer);

    notificationTimer = window.setTimeout(
        function() {

            notification.classList.remove("show");

        },
        3000
    );

}


/* ==========================================
   PLAN SELECTION
========================================== */

planButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            const selectedPlan =
                button.dataset.plan;

            const card =
                button.closest(".pricing-card");

            const selectedPrice =
                card.querySelector(".price").textContent;

            const billingText =
                currentPeriod === "monthly"
                    ? "per month"
                    : "per year";


            const message =
                "You selected " +
                selectedPlan +
                " — $" +
                selectedPrice +
                " " +
                billingText +
                ".";


            showNotification(message);

        }
    );

});


/* ==========================================
   INITIALIZATION
========================================== */

console.log(
    "NEXORA Membership Pricing Website Loaded Successfully!"
);

console.log(
    "Available plans: Standard, Pro, Project-Based"
);

console.log(
    "Billing options: Monthly and Yearly"
);

