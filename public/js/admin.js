const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    panels.forEach((panel) => panel.classList.remove("active"));

    button.classList.add("active");
    const target = document.getElementById(button.dataset.target);
    if (target) {
      target.classList.add("active");
    }
    if (button.dataset.target === "revenue-panel") {
      updateRevenueDashboard();
    }
  });
});

function setSubPanel(showId, hideId, clickedButton) {
  document.getElementById(showId).style.display =
    showId === "quick-book" ? "grid" : "block";
  document.getElementById(hideId).style.display = "none";

  if (clickedButton) {
    const buttonGroup = clickedButton.parentElement;
    buttonGroup.querySelectorAll(".sub-tab").forEach((button) => {
      button.classList.remove("active");
    });
    clickedButton.classList.add("active");
  }
}

function UpcomingEvent(clickedButton) {
  setSubPanel("upcoming", "past", clickedButton);
}

function PastEvent(clickedButton) {
  setSubPanel("past", "upcoming", clickedButton);
}

function PendingBooking(clickedButton) {
  setSubPanel("pending-bookings", "quick-book", clickedButton);
}

function QuickBook(clickedButton) {
  setSubPanel("quick-book", "pending-bookings", clickedButton);
}

function openUpcomingPopup(clickedButton) {
  const row = clickedButton.closest("tr");
  const cells = row.querySelectorAll("td");
  const eventId = row.dataset.eventid || row.getAttribute("data-eventId") || "";

  document.getElementById("popup-event-name").textContent =
    cells[0].textContent;
  document.getElementById("popup-event-type").textContent =
    cells[1].textContent;
  document.getElementById("popup-event-location").textContent =
    cells[2].textContent;
  document.getElementById("popup-event-date").value =
    cells[3].textContent;
    document.getElementById("popup-event-id").value = eventId;
    document.getElementById("pcomplete-event-id").value = eventId;
    document.getElementById("popup-event-visibility").textContent =
    row.dataset.visibility || "Not set";
  document.getElementById("popup-event-ticket").textContent =
    row.dataset.ticket || "Not set";
  document.getElementById("popup-event-details").textContent =
    row.dataset.details || "No details available";

  hideUpcomingActionPanels();

  document.getElementById("popup-overlay").classList.add("active");
  document.getElementById("upcoming-popup").classList.add("active");
}

function closeUpcomingPopup() {
  document.getElementById("popup-overlay").classList.remove("active");
  document.getElementById("upcoming-popup").classList.remove("active");
  hideUpcomingActionPanels();
}

function openPastPopup(clickedButton) {
  const row = clickedButton.closest("tr");
  const cells = row.querySelectorAll("td");
  const popup = document.getElementById("past-popup");

  popup.querySelector("#popup-event-name").textContent = cells[0].textContent;
  popup.querySelector("#popup-event-type").textContent = cells[1].textContent;
  popup.querySelector("#popup-event-location").textContent =
    cells[2].textContent;
  popup.querySelector("#popup-event-date").textContent = cells[3].textContent;
  popup.querySelector("#popup-event-visibility").textContent =
    row.dataset.visibility || "Not set";
  popup.querySelector("#popup-event-ticket").textContent =
    row.dataset.ticket || "Not set";
  popup.querySelector("#popup-event-details").textContent =
    row.dataset.details || "No details available";
  popup.querySelector("#popup-event-collected-amount").textContent =
    row.dataset.collectedAmount || "Not set";
  popup.querySelector("#popup-evnet-vender-expense").textContent =
    row.dataset.venderExpense || "Not set";
  popup.querySelector("#popup-event-venue-cost").textContent =
    row.dataset.venueCost || "Not set";
  popup.querySelector("#popup-evnet-ticket-sale").textContent =
    row.dataset.ticketSale || "Not set";

  document.getElementById("popup-overlay").classList.add("active");
  popup.classList.add("active");
}

function closePastPopup() {
  document.getElementById("popup-overlay").classList.remove("active");
  document.getElementById("past-popup").classList.remove("active");
}

function showUpcomingAction(actionType) {
  hideUpcomingActionPanels();
  const panelId =
    actionType === "cancel" ? "cancel-event-panel" : "complete-event-panel";
  document.getElementById(panelId).classList.add("active");
}

function hideUpcomingActionPanels() {
  document.querySelectorAll(".upcoming-action-panel").forEach((panel) => {
    panel.classList.remove("active");
  });
}

function openBookingPopup(clickedButton) {
  const row = clickedButton.closest("tr");
  const cells = row.querySelectorAll("td");

  document.getElementById("booking-name").value = cells[0].textContent;
  document.getElementById("booking-contact").value = cells[1].textContent;
  document.getElementById("booking-event-date").value = cells[2].textContent;
  document.getElementById("booking-email").value = row.dataset.email || "";
  document.getElementById("booking-event-name").value = row.dataset.eventName || "";
  document.getElementById("booking-event-details").value = row.dataset.details || "";
  document.getElementById("booking-event-type").value = row.dataset.type || "";
  document.getElementById("booking-event-location").value = row.dataset.location || "";
  document.getElementById("popup-overlay").classList.add("active");
  document.getElementById("booking-popup").classList.add("active");
}

function closeBookingPopup() {
  document.getElementById("popup-overlay").classList.remove("active");
  document.getElementById("booking-popup").classList.remove("active");
}

function closeAllPopups() {
  document.getElementById("popup-overlay").classList.remove("active");
  document.getElementById("upcoming-popup").classList.remove("active");
  document.getElementById("booking-popup").classList.remove("active");
  document.getElementById("past-popup").classList.remove("active");
}

function setCheckedRadio(name, value) {
  document.querySelectorAll(`input[name="${name}"]`).forEach((radio) => {
    radio.checked = radio.value === value;
  });
}

function updateTicketPriceField(radioName, fieldId, inputId) {
  const selectedTicket = document.querySelector(
    `input[name="${radioName}"]:checked`,
  );
  const priceField = document.getElementById(fieldId);
  const priceInput = document.getElementById(inputId);
  const shouldShowPrice = selectedTicket && selectedTicket.value === "Yes";

  priceField.classList.toggle("active", shouldShowPrice);
  priceInput.required = shouldShowPrice;

  if (!shouldShowPrice) {
    priceInput.value = "";
  }
}

function setupTicketPriceToggle(radioName, fieldId, inputId) {
  document.querySelectorAll(`input[name="${radioName}"]`).forEach((radio) => {
    radio.addEventListener("change", () => {
      updateTicketPriceField(radioName, fieldId, inputId);
    });
  });
}

setupTicketPriceToggle(
  "ticket",
  "quick-ticket-price-field",
  "quick-ticket-price",
);
setupTicketPriceToggle(
  "bookingTicket",
  "booking-ticket-price-field",
  "booking-ticket-price"
);