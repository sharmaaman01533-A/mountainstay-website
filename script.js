
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const destination = document.getElementById("destination");
  const searchButton = document.getElementById("searchButton");
  const propertyCards = document.querySelectorAll(".property-card");
  const noResults = document.getElementById("noResults");
  const bookingForm = document.getElementById("bookingForm");
  const selectedProperty = document.getElementById("property");
  const bookingSection = document.getElementById("booking");

  // Set minimum date to today
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = localToday;
  });

  // Search properties by destination
  function searchStays() {
    const selectedDestination = destination
      ? destination.value.toLowerCase()
      : "all";

    let visibleCount = 0;

    propertyCards.forEach(card => {
      const location = (card.dataset.location || "").toLowerCase();

      const matches =
        selectedDestination === "all" ||
        selectedDestination === location;

      card.hidden = !matches;

      if (matches) visibleCount++;
    });

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }
  }

  if (searchButton) {
    searchButton.addEventListener("click", searchStays);
  }

  if (destination) {
    destination.addEventListener("change", searchStays);
  }

  // Select a property for enquiry
  document.querySelectorAll("[data-property]").forEach(button => {
    button.addEventListener("click", () => {
      if (selectedProperty) {
        selectedProperty.value = button.dataset.property;
      }

      if (bookingSection) {
        bookingSection.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Demo enquiry form
  if (bookingForm) {
    bookingForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!bookingForm.reportValidity()) return;

      const formData = new FormData(bookingForm);
      const name = formData.get("guestName");
      const property = formData.get("property");
      const date = formData.get("bookingDate");

      alert(
        "Your demo enquiry is ready, " + name + "!\n\n" +
        "Property: " + property + "\n" +
        "Check-in: " + date + "\n\n" +
        "This is a demonstration only. " +
        "No real booking has been created or saved."
      );

      bookingForm.reset();
    });
  }

  // Current year in footer
  const year = document.getElementById("currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
