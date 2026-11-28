# mountainstay-website

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MountainStay | Discover Himachal</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #faf9f6;
  color: #26352e;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 7%;
  background: #173b32;
  color: white;
}

.logo {
  font-size: 25px;
  font-weight: bold;
  color: #e7c78b;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
  font-size: 14px;
}

.hero {
  min-height: 540px;
  display: flex;
  align-items: center;
  padding: 60px 8%;
  color: white;
  background:
  linear-gradient(90deg, #102c26dd, #102c2633),
  url("https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600");
  background-size: cover;
  background-position: center;
}

.hero-content {
  max-width: 600px;
}

.hero h1 {
  font-size: clamp(38px, 6vw, 65px);
  line-height: 1.1;
  margin-bottom: 20px;
}

.hero p {
  font-size: 17px;
  line-height: 1.7;
  margin-bottom: 28px;
}

.btn {
  display: inline-block;
  background: #d9b675;
  color: #173b32;
  padding: 15px 26px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
}

.search {
  background: white;
  width: 86%;
  max-width: 1000px;
  margin: -35px auto 0;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 8px 30px #00000015;
  display: grid;
  grid-template-columns: repeat(3, 1fr) auto;
  gap: 15px;
  position: relative;
}

.search label {
  display: block;
  font-size: 13px;
  margin-bottom: 8px;
  font-weight: bold;
}

.search input,
.search select {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background: white;
}

.search button {
  align-self: end;
  padding: 13px 20px;
  background: #173b32;
  color: white;
  border: none;
  border-radius: 5px;
}

section {
  padding: 75px 8%;
  text-align: center;
}

.section-title {
  font-size: 32px;
  margin-bottom: 12px;
}

.section-subtitle {
  color: #777;
  margin-bottom: 35px;
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.feature {
  background: white;
  padding: 30px 20px;
  border-radius: 9px;
  box-shadow: 0 5px 20px #00000009;
}

.feature span {
  font-size: 35px;
}

.feature h3 {
  margin: 15px 0 10px;
}

.feature p {
  color: #777;
  line-height: 1.6;
}

footer {
  background: #173b32;
  color: white;
  padding: 30px;
  text-align: center;
}

@media(max-width: 700px) {
  header {
    padding: 18px;
  }

  nav a {
    margin-left: 8px;
    font-size: 12px;
  }

  .hero {
    min-height: 470px;
    padding: 45px 22px;
  }

  .search {
    grid-template-columns: 1fr;
    width: 90%;
  }

  .features {
    grid-template-columns: 1fr;
  }

  section {
    padding: 55px 20px;
  }
}
</style>
</head>

<body>

<header>
  <div class="logo">MountainStay 🏔️</div>
  <nav>
    <a href="#home">Home</a>
    <a href="#explore">Explore</a>
    <a href="#about">About</a>
  </nav>
</header>

<div class="hero" id="home">
  <div class="hero-content">
    <h1>Find Your Escape in the Mountains</h1>
    <p>
      Discover beautiful hotels, peaceful homestays
      and unforgettable mountain experiences in Himachal Pradesh.
    </p>
    <a href="#explore" class="btn">Explore Stays</a>
  </div>
</div>

<div class="search">
  <div>
    <label>Destination</label>
    <select>
      <option>Select destination</option>
      <option>Shimla</option>
      <option>Manali</option>
      <option>Kasol</option>
      <option>Bir Billing</option>
      <option>Dalhousie</option>
    </select>
  </div>

  <div>
    <label>Check-in</label>
    <input type="date">
  </div>

  <div>
    <label>Guests</label>
    <select>
      <option>2 Guests</option>
      <option>1 Guest</option>
      <option>3 Guests</option>
      <option>4 Guests</option>
    </select>
  </div>

  <button onclick="document.getElementById('explore').scrollIntoView({behavior:'smooth'})">
    Search Stays
  </button>
</div>

<section id="explore">
  <h2 class="section-title">Explore Himachal</h2>
  <p class="section-subtitle">
    Your next mountain getaway starts here.
  </p>

  <div class="features">
    <div class="feature">
      <span>🏡</span>
      <h3>Beautiful Homestays</h3>
      <p>Experience warm hospitality and peaceful surroundings.</p>
    </div>

    <div class="feature">
      <span>🏨</span>
      <h3>Premium Hotels</h3>
      <p>Enjoy comfort and memorable mountain holidays.</p>
    </div>

    <div class="feature">
      <span>🏔️</span>
      <h3>Mountain Retreats</h3>
      <p>Discover scenic escapes close to nature.</p>
    </div>
  </div>
</section>

<section id="about">
  <h2 class="section-title">About MountainStay</h2>
  <p class="section-subtitle">
    Discover stays, explore destinations and plan your next
    Himachal adventure with MountainStay.
  </p>
</section>

<footer>
  <p>© 2026 MountainStay. All Rights Reserved.</p>
  <p>Discover Himachal. Stay closer to nature.</p>
</footer>

</body>
</html>
