# mountainstay-website

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>MountainStay | Premium Himachal Stays</title>

  <meta name="description" content="Discover beautiful hotels, cottages and homestays in Himachal Pradesh with MountainStay.">

  <meta name="theme-color" content="#153d30">

  <link rel="stylesheet" href="./style.css">
  <link rel="manifest" href="./manifest.json">

  <style>
    .hero-tag {
      color: #edbd70;
      letter-spacing: 3px;
      font-size: 12px;
      font-weight: bold;
      margin-bottom: 16px;
    }

    .hero-content .btn { margin-top: 5px; }

    .search-panel button { width: 100%; }

    .property-card[hidden],
    #noResults[hidden] { display: none !important; }

    .booking-note {
      color: #718078;
      font-size: 13px;
      margin-top: 14px;
    }

    .top-label {
      color: #a56c1d;
      font-size: 12px;
      font-weight: bold;
      letter-spacing: 2px;
      margin-bottom: 8px;
    }

    .destination-card img { height: 230px; }

    .property-info .location {
      font-size: 14px;
    }

    .feature-icon {
      font-size: 30px;
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 22px;
      margin: 20px 0;
    }

    .footer-links a:hover { color: #edbd70; }

    @media(max-width: 760px) {
      .search-panel { margin-top: 20px; }
      section { padding: 55px 0; }
    }
  </style>
</head>

<body>

<header>
  <div class="container navbar">
    <a href="#home" class="logo">
      Mountain<span>Stay</span> 🏔️
    </a>

    <nav class="nav-links">
      <a href="#home">Home</a>
      <a href="#destinations">Destinations</a>
      <a href="#stays">Stays</a>
      <a href="#about">About</a>
      <a href="#booking" class="btn">Enquire Now</a>
    </nav>
  </div>
</header>

<main>

  <!-- HERO SECTION -->
  <section class="hero" id="home">
    <div class="container">
      <div class="hero-content">

        <div class="hero-tag">EXPERIENCE THE HIMALAYAS</div>

        <h1>Find Your Perfect Mountain Escape.</h1>

        <p>
          Discover beautiful stays, peaceful surroundings
          and unforgettable experiences across Himachal Pradesh.
        </p>

        <a href="#stays" class="btn">Explore Stays →</a>

      </div>
    </div>
  </section>

  <!-- SEARCH SECTION -->
  <div class="container">
    <div class="search-panel">

      <select id="destination" aria-label="Choose destination">
        <option value="all">All Destinations</option>
        <option value="manali">Manali</option>
        <option value="shimla">Shimla</option>
        <option value="kasol">Kasol</option>
      </select>

      <input
        type="date"
        id="searchDate"
        aria-label="Check-in date"
      >

      <select id="searchGuests" aria-label="Number of guests">
        <option value="1">1 Guest</option>
        <option value="2" selected>2 Guests</option>
        <option value="3">3 Guests</option>
        <option value="4">4 Guests</option>
      </select>

      <button class="btn" id="searchButton" type="button">
        Search Stays
      </button>

    </div>
  </div>

  <!-- DESTINATIONS -->
  <section id="destinations">
    <div class="container">

      <div class="section-heading">
        <div class="top-label">EXPLORE HIMACHAL</div>
        <h2>Discover Your Destination</h2>
        <p>Explore some of the most beautiful mountain destinations.</p>
      </div>

      <div class="destination-grid">

        <article class="destination-card">
          <img
            src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85"
            alt="Mountain landscape near Manali"
            loading="lazy"
          >
          <div class="destination-info">
            <h3>Manali</h3>
            <p>Mountains, adventure and beautiful valleys.</p>
          </div>
        </article>

        <article class="destination-card">
          <img
            src="https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=85"
            alt="Himalayan hill scenery"
            loading="lazy"
          >
          <div class="destination-info">
            <h3>Shimla</h3>
            <p>Colonial charm and peaceful hill views.</p>
          </div>
        </article>

        <article class="destination-card">
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85"
            alt="Mountain valley and river"
            loading="lazy"
          >
          <div class="destination-info">
            <h3>Kasol</h3>
            <p>Riverside scenery and relaxing escapes.</p>
          </div>
        </article>

      </div>
    </div>
  </section>

  <!-- PROPERTY LISTINGS -->
  <section id="stays">
    <div class="container">

      <div class="section-heading">
        <div class="top-label">HANDPICKED STAYS</div>
        <h2>Explore Mountain Stays</h2>
        <p>Find a place to enjoy your next Himachal getaway.</p>
      </div>

      <div class="property-grid" id="propertyGrid">

        <article class="property-card" data-location="manali">
          <img
            src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=85"
            alt="Mountain accommodation in Manali"
            loading="lazy"
          >

          <div class="property-info">
            <h3>Mountain View Retreat</h3>
            <p class="location">📍 Manali, Himachal Pradesh</p>
            <p>Peaceful mountain-view stay.</p>
            <p class="price">₹3,499 <small>/ night</small></p>

            <button
              class="btn"
              type="button"
              data-property="Mountain View Retreat"
            >
              Enquire Now
            </button>
          </div>
        </article>

        <article class="property-card" data-location="shimla">
          <img
            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=85"
            alt="Wooden cottage in Shimla"
            loading="lazy"
          >

          <div class="property-info">
            <h3>Pine Valley Homestay</h3>
            <p class="location">📍 Shimla, Himachal Pradesh</p>
            <p>Cozy cottage surrounded by nature.</p>
            <p class="price">₹2,499 <small>/ night</small></p>

            <button
              class="btn"
              type="button"
              data-property="Pine Valley Homestay"
            >
              Enquire Now
            </button>
          </div>
        </article>

        <article class="property-card" data-location="kasol">
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85"
            alt="Mountain scenery near Kasol"
            loading="lazy"
          >

          <div class="property-info">
            <h3>Riverside Escape</h3>
            <p class="location">📍 Kasol, Himachal Pradesh</p>
            <p>A relaxing nature-inspired getaway.</p>
            <p class="price">₹2,999 <small>/ night</small></p>

            <button
              class="btn"
              type="button"
              data-property="Riverside Escape"
            >
              Enquire Now
            </button>
          </div>
        </article>

      </div>

      <p id="noResults" hidden>
        No sample stays found for this destination.
      </p>

      <p class="booking-note">
        Note: These are demonstration listings and prices, not confirmed
        real properties or live availability.
      </p>

    </div>
  </section>

  <!-- FEATURES -->
  <section class="features">
    <div class="container">

      <div class="section-heading">
        <div class="top-label">WHY MOUNTAINSTAY</div>
        <h2>A Better Way to Explore</h2>
        <p>Designed to make discovering mountain stays easier.</p>
      </div>

      <div class="feature-grid">

        <article class="feature-card">
          <div class="feature-icon">🏔️</div>
          <h3>Beautiful Destinations</h3>
          <p>Discover scenic locations across Himachal Pradesh.</p>
        </article>

        <article class="feature-card">
          <div class="feature-icon">🏡</div>
          <h3>Unique Stays</h3>
          <p>Explore hotels, cottages and homestay options.</p>
        </article>

        <article class="feature-card">
          <div class="feature-icon">✨</div>
          <h3>Simple Experience</h3>
          <p>Find stays and send an enquiry with ease.</p>
        </article>

      </div>
    </div>
  </section>

  <!-- BOOKING ENQUIRY -->
  <section id="booking">
    <div class="container">

      <div class="section-heading">
        <div class="top-label">PLAN YOUR TRIP</div>
        <h2>Send a Booking Enquiry</h2>
        <p>Choose a sample property and enter your trip details.</p>
      </div>

      <form class="booking-form" id="bookingForm">

        <label for="guestName">Your Name</label>
        <input
          type="text"
          id="guestName"
          name="guestName"
          placeholder="Enter your name"
          maxlength="80"
          required
        >

        <label for="property">Select Property</label>
        <select id="property" name="property" required>
          <option value="">Choose a property</option>
          <option value="Mountain View Retreat">Mountain View Retreat</option>
          <option value="Pine Valley Homestay">Pine Valley Homestay</option>
          <option value="Riverside Escape">Riverside Escape</option>
        </select>

        <label for="bookingDate">Check-in Date</label>
        <input
          type="date"
          id="bookingDate"
          name="bookingDate"
          required
        >

        <label for="guestCount">Number of Guests</label>
        <select id="guestCount" name="guestCount">
          <option>1 Guest</option>
          <option selected>2 Guests</option>
          <option>3 Guests</option>
          <option>4 Guests</option>
        </select>

        <button class="btn" type="submit">
          Submit Demo Enquiry
        </button>

        <p class="booking-note">
          This is a demo form. It does not send or save personal
          information and does not create a real reservation.
        </p>

      </form>
    </div>
  </section>

  <!-- ABOUT -->
  <section class="about" id="about">
    <div class="container">
      <div class="top-label">OUR VISION</div>
      <div class="section-heading">
        <h2>About MountainStay</h2>
      </div>

      <p>
        MountainStay is a travel platform concept focused on helping
        travellers discover beautiful hotels, homestays and cottages
        across Himachal Pradesh. Our vision is to make exploring
        mountain destinations simple and enjoyable.
      </p>
    </div>
  </section>

</main>

<!-- FOOTER -->
<footer>
  <div class="container">

    <div class="logo">Mountain<span>Stay</span> 🏔️</div>

    <p>Discover. Explore. Stay.</p>

    <div class="footer-links">
      <a href="#home">Home</a>
      <a href="#destinations">Destinations</a>
      <a href="#stays">Stays</a>
      <a href="#booking">Enquiry</a>
      <a href="#about">About</a>
    </div>

    <p>© <span id="currentYear">2026</span> MountainStay.</p>
    <p>Explore Himachal. Stay closer to nature.</p>

  </div>
</footer>

<script src="./script.js" defer></script>

<script>
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js")
        .catch(error => console.error("Service worker:", error));
    });
  }
</script>

</body>
</html>


  


          
  
