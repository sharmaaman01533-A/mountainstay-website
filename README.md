# mountainstay-website


<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MountainStay | Himachal Pradesh</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, sans-serif;
  color: #26352d;
  background: #f7f8f5;
  line-height: 1.6;
}

header {
  background: #153d30;
  color: white;
  padding: 16px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.logo {
  font-size: 24px;
  font-weight: bold;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 18px;
}

.hero {
  min-height: 440px;
  background:
    linear-gradient(#10251d88, #10251d88),
    url("https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=85")
    center/cover;
  color: white;
  text-align: center;
  padding: 110px 20px 70px;
}

.hero h1 {
  font-size: clamp(32px, 6vw, 52px);
  margin-bottom: 12px;
}

.hero p {
  font-size: 18px;
  margin-bottom: 25px;
}

.btn {
  display: inline-block;
  background: #d99a42;
  color: #17271f;
  border: none;
  padding: 13px 23px;
  border-radius: 7px;
  font-size: 16px;
  font-weight: bold;
  text-decoration: none;
  cursor: pointer;
}

section {
  padding: 55px 7%;
}

.section-heading {
  text-align: center;
  margin-bottom: 30px;
}

.section-heading h2 {
  font-size: 30px;
  color: #153d30;
}

.search-box {
  background: white;
  max-width: 850px;
  margin: -35px auto 0;
  position: relative;
  padding: 22px;
  border-radius: 12px;
  box-shadow: 0 5px 20px #00000018;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

input, select, textarea {
  width: 100%;
  padding: 13px;
  border: 1px solid #d6ddd8;
  border-radius: 6px;
  font-size: 15px;
  background: white;
}

.search-box button {
  width: 100%;
}

.property-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}

.property-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 18px #00000012;
}

.property-card img {
  width: 100%;
  height: 210px;
  object-fit: cover;
}

.property-info {
  padding: 18px;
}

.property-info h3 {
  color: #153d30;
  margin-bottom: 5px;
}

.price {
  color: #b47724;
  font-size: 19px;
  font-weight: bold;
  margin: 10px 0;
}

.property-info .btn {
  width: 100%;
  text-align: center;
}

.booking-form {
  max-width: 600px;
  margin: auto;
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 5px 25px #00000012;
}

.booking-form label {
  display: block;
  margin: 15px 0 7px;
  font-weight: bold;
}

.booking-form button {
  width: 100%;
  margin-top: 20px;
}

.about {
  background: #eaf0eb;
  text-align: center;
}

footer {
  background: #153d30;
  color: white;
  text-align: center;
  padding: 25px;
}

@media(max-width: 600px) {
  header {
    justify-content: center;
    text-align: center;
  }

  nav a {
    margin: 0 7px;
  }

  .hero {
    padding-top: 85px;
  }
}
</style>
</head>

<body>

<header>
  <div class="logo">MountainStay 🏔️</div>
  <nav>
    <a href="#home">Home</a>
    <a href="#stays">Stays</a>
    <a href="#booking">Booking</a>
    <a href="#about">About</a>
  </nav>
</header>

<main>

<section class="hero" id="home">
  <h1>Discover Beautiful Himachal</h1>
  <p>Find your perfect mountain getaway.</p>
  <a href="#stays" class="btn">Explore Stays</a>
</section>

<div class="search-box">
  <select id="destination">
    <option value="all">All Destinations</option>
    <option value="Manali">Manali</option>
    <option value="Shimla">Shimla</option>
    <option value="Kasol">Kasol</option>
  </select>

  <input type="date" id="searchDate">

  <select id="searchGuests">
    <option value="1">1 Guest</option>
    <option value="2" selected>2 Guests</option>
    <option value="3">3 Guests</option>
    <option value="4">4 Guests</option>
  </select>

  <button class="btn" onclick="searchStays()">Search Stays</button>
</div>

<section id="stays">
  <div class="section-heading">
    <h2>Explore Mountain Stays</h2>
    <p>Discover sample stays across Himachal Pradesh.</p>
  </div>

  <div class="property-grid" id="propertyGrid">

    <article class="property-card" data-location="Manali">
      <img src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80" alt="Mountain accommodation">
      <div class="property-info">
        <h3>Mountain View Retreat</h3>
        <p>📍 Manali, Himachal Pradesh</p>
        <p class="price">₹3,499 / night</p>
        <button class="btn" onclick="chooseProperty('Mountain View Retreat')">Enquire Now</button>
      </div>
    </article>

    <article class="property-card" data-location="Shimla">
      <img src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80" alt="Wooden cottage">
      <div class="property-info">
        <h3>Pine Valley Homestay</h3>
        <p>📍 Shimla, Himachal Pradesh</p>
        <p class="price">₹2,499 / night</p>
        <button class="btn" onclick="chooseProperty('Pine Valley Homestay')">Enquire Now</button>
      </div>
    </article>

    <article class="property-card" data-location="Kasol">
      <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80" alt="Mountain riverside scenery">
      <div class="property-info">
        <h3>Riverside Escape</h3>
        <p>📍 Kasol, Himachal Pradesh</p>
        <p class="price">₹2,999 / night</p>
        <button class="btn" onclick="chooseProperty('Riverside Escape')">Enquire Now</button>
      </div>
    </article>

  </div>
  <p id="noResults" style="display:none;text-align:center;margin-top:20px;">No sample stays found for this destination.</p>
</section>

<section id="booking">
  <div class="section-heading">
    <h2>Plan Your Mountain Getaway</h2>
    <p>Send a booking enquiry.</p>
  </div>

  <form class="booking-form" id="bookingForm">

    <label for="guestName">Your Name</label>
    <input type="text" id="guestName" placeholder="Enter your name" required>

    <label for="property">Select Property</label>
    <select id="property" required>
      <option value="">Choose a property</option>
      <option>Mountain View Retreat</option>
      <option>Pine Valley Homestay</option>
      <option>Riverside Escape</option>
    </select>

    <label for="bookingDate">Check-in Date</label>
    <input type="date" id="bookingDate" required>

    <label for="guestCount">Number of Guests</label>
    <select id="guestCount">
      <option>1 Guest</option>
      <option selected>2 Guests</option>
      <option>3 Guests</option>
      <option>4 Guests</option>
    </select>

    <button class="btn" type="submit">Send Enquiry</button>

  </form>
</section>

<section class="about" id="about">
  <div class="section-heading">
    <h2>About MountainStay</h2>
  </div>
  <p>
    MountainStay is a demo platform concept designed to help travellers
    explore hotels and homestays in the beautiful hills of Himachal Pradesh.
  </p>
</section>

</main>

<footer>
  <p>© 2026 MountainStay. All rights reserved.</p>
  <p>Explore Himachal. Stay closer to nature.</p>
</footer>

<script>
function searchStays() {
  const destination = document.getElementById("destination").value;
  const cards = document.querySelectorAll(".property-card");
  let visibleCount = 0;

  cards.forEach(card => {
    const location = card.dataset.location;
    const show = destination === "all" || location === destination;

    card.style.display = show ? "block" : "none";

    if (show) visibleCount++;
  });

  document.getElementById("noResults").style.display =
    visibleCount === 0 ? "block" : "none";
}

function chooseProperty(name) {
  document.getElementById("property").value = name;
  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}

const today = new Date().toISOString().split("T")[0];

document.getElementById("searchDate").min = today;
document.getElementById("bookingDate").min = today;

document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("guestName").value;
  const property = document.getElementById("property").value;
  const date = document.getElementById("bookingDate").value;
  const guests = document.getElementById("guestCount").value;

  alert(
    "Demo Enquiry Submitted!\n\n" +
    "Name: " + name +
    "\nProperty: " + property +
    "\nCheck-in: " + date +
    "\nGuests: " + guests +
    "\n\nThis is only a demo. No actual booking was made or saved."
  );

  this.reset();
});
</script>

</body>
</html>




  
