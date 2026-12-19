(() => {
  "use strict";

  const config = window.CITY_HOTSPOTS_CONFIG || {};
  const data = window.CITY_HOTSPOTS_DATA;
  const storageKey = "city-hotspots-guest-v1";
  const dailyCap = 200;

  const emptyState = () => ({
    points: 0,
    checkIns: [],
    ratings: {},
    venueVisitedPoints: {},
    pioneerVenues: []
  });

  let state = loadState();

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey));
      return parsed && typeof parsed === "object" ? { ...emptyState(), ...parsed } : emptyState();
    } catch {
      return emptyState();
    }
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function todayKey(date = new Date()) {
    return date.toISOString().slice(0, 10);
  }

  function venueBySlug(slug) {
    return data.venues.find((venue) => venue.slug === slug);
  }

  function visitedPoints(venue) {
    return venue.visitedPoints + (state.venueVisitedPoints[venue.slug] || 0);
  }

  function myVisits(slug) {
    return state.checkIns.filter((checkIn) => checkIn.slug === slug).length;
  }

  function ratingFor(venue) {
    const mine = state.ratings[venue.slug];
    if (!mine) return { rating: venue.rating, count: venue.ratingCount };
    const total = (venue.rating || 0) * venue.ratingCount + mine;
    const count = venue.ratingCount + 1;
    return { rating: total / count, count };
  }

  function discoverOrder(a, b) {
    const aPoints = visitedPoints(a);
    const bPoints = visitedPoints(b);
    const aUnrated = ratingFor(a).count === 0 ? 0 : 1;
    const bUnrated = ratingFor(b).count === 0 ? 0 : 1;
    return aPoints - bPoints || aUnrated - bUnrated || b.bountyPoints - a.bountyPoints || a.name.localeCompare(b.name);
  }

  function popularOrder(a, b) {
    return visitedPoints(b) - visitedPoints(a) || (ratingFor(b).rating || 0) - (ratingFor(a).rating || 0);
  }

  function badgeProgress() {
    const uniqueVenues = new Set(state.checkIns.map((c) => c.slug));
    const cities = new Set(state.checkIns.map((c) => venueBySlug(c.slug)?.city).filter(Boolean));
    const maxVisits = Math.max(0, ...data.venues.map((venue) => myVisits(venue.slug)));
    const cafeBakery = new Set(state.checkIns.filter((c) => ["Café", "Bakery"].includes(venueBySlug(c.slug)?.category)).map((c) => c.slug)).size;
    const culture = new Set(state.checkIns.filter((c) => ["Gallery", "Bookshop"].includes(venueBySlug(c.slug)?.category)).map((c) => c.slug)).size;

    return {
      "first-steps": state.checkIns.length,
      pioneer: state.pioneerVenues.length,
      "gem-hunter": state.pioneerVenues.length,
      regular: maxVisits,
      "city-hopper": cities.size,
      "cafe-connoisseur": cafeBakery,
      "culture-vulture": culture,
      "local-legend": state.points,
      uniqueVenues: uniqueVenues.size,
      cities: cities.size
    };
  }

  function earnedBadges(progress = badgeProgress()) {
    return data.badges.filter((badge) => (progress[badge.id] || 0) >= badge.target);
  }

  function levelTitle(points) {
    if (points >= 300) return "Local Legend";
    if (points >= 200) return "Hidden Gem Hunter";
    if (points >= 100) return "City Explorer";
    if (points >= 50) return "Pioneer";
    return "New Explorer";
  }

  function toast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => el.classList.remove("show"), 3600);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function venueCard(venue) {
    const rating = ratingFor(venue);
    const visits = myVisits(venue.slug);
    const points = visitedPoints(venue);
    const isNew = points === 0;
    const isUnrated = rating.count === 0;
    const checkedToday = state.checkIns.some((c) => c.slug === venue.slug && c.day === todayKey());
    const myRating = state.ratings[venue.slug] || 0;

    return `
      <article class="venue" id="venue-${venue.slug}" data-venue-card="${venue.slug}">
        <h3>${escapeHtml(venue.name)}</h3>
        <p class="meta">${escapeHtml(venue.area)}, ${escapeHtml(venue.city)} · ${escapeHtml(venue.category)}</p>
        <p>${escapeHtml(venue.blurb)}</p>
        ${venue.source ? `<p class="source">Source: ${escapeHtml(venue.source)} contributors</p>` : ""}
        <div class="pills">
          ${isNew ? '<span class="pill new">Never visited</span>' : `<span class="pill">${points} visited points</span>`}
          ${isUnrated ? '<span class="pill hot">Unrated</span>' : `<span class="pill">★ ${rating.rating.toFixed(1)} (${rating.count})</span>`}
          <span class="pill hot">+${venue.bountyPoints} pioneer points</span>
          ${visits ? `<span class="pill">You visited ${visits}×</span>` : ""}
        </div>
        <button class="primary" type="button" data-checkin="${venue.slug}" ${checkedToday ? "disabled" : ""}>
          ${checkedToday ? "Checked in today" : "Check in"}
        </button>
        <button class="secondary" type="button" data-share="${venue.slug}">Share place</button>
        <button class="secondary" type="button" data-map-provider="google" data-map-venue="${venue.slug}">Google Maps</button>
        <button class="secondary" type="button" data-map-provider="apple" data-map-venue="${venue.slug}">Apple Maps</button>
        ${visits ? `
          <div class="stars" aria-label="Rate ${escapeHtml(venue.name)}">
            ${[1,2,3,4,5].map((star) => `
              <button class="star ${star <= myRating ? "selected" : ""}" type="button"
                data-rate="${venue.slug}" data-stars="${star}"
                aria-label="Rate ${star} star${star === 1 ? "" : "s"}">★</button>
            `).join("")}
          </div>
          <p class="small">${myRating ? `Your rating: ${myRating} star${myRating === 1 ? "" : "s"}` : "Rate this place after your visit."}</p>
        ` : ""}
      </article>`;
  }

  function fillFilters() {
    const city = document.getElementById("filter-city");
    const category = document.getElementById("filter-category");
    city.innerHTML = '<option value="">All cities</option>' + data.cities.map((name) => `<option>${escapeHtml(name)}</option>`).join("");
    category.innerHTML = '<option value="">All categories</option>' + data.categories.map((name) => `<option>${escapeHtml(name)}</option>`).join("");
  }

  function filteredVenues() {
    const city = document.getElementById("filter-city").value;
    const category = document.getElementById("filter-category").value;
    const search = document.getElementById("filter-search").value.trim().toLowerCase();
    return data.venues.filter((venue) => {
      const haystack = `${venue.name} ${venue.city} ${venue.area} ${venue.category} ${venue.blurb}`.toLowerCase();
      return (!city || venue.city === city) &&
             (!category || venue.category === category) &&
             (!search || haystack.includes(search));
    });
  }

  function render() {
    const progress = badgeProgress();
    const badges = earnedBadges(progress);

    document.getElementById("stat-points").textContent = state.points;
    document.getElementById("stat-checkins").textContent = state.checkIns.length;
    document.getElementById("stat-badges").textContent = badges.length;

    const discover = filteredVenues().sort(discoverOrder);
    document.getElementById("discover-list").innerHTML =
      discover.length ? discover.map(venueCard).join("") : '<div class="card">No places match those filters yet. Try widening the search.</div>';

    document.getElementById("popular-list").innerHTML =
      [...data.venues].sort(popularOrder).map(venueCard).join("");

    document.getElementById("passport-summary").innerHTML = `
      <h3>${levelTitle(state.points)}</h3>
      <p><strong>${state.points} points</strong> · ${state.checkIns.length} check-ins · ${progress.uniqueVenues} venues · ${progress.cities} cities</p>
      <p class="small">One scoring check-in per venue per day. Repeat visits earn diminishing points, with a ${dailyCap}-point daily cap.</p>`;

    document.getElementById("badge-list").innerHTML = data.badges.map((badge) => {
      const value = Math.min(progress[badge.id] || 0, badge.target);
      const earned = value >= badge.target;
      return `
        <article class="badge ${earned ? "earned" : ""}">
          <div class="icon" aria-hidden="true">${badge.icon}</div>
          <h3>${escapeHtml(badge.name)}</h3>
          <p>${escapeHtml(badge.description)}</p>
          <div class="progress"><span style="width:${(value / badge.target) * 100}%"></span></div>
          <p class="small">${earned ? "Earned" : `${value} / ${badge.target}`}</p>
        </article>`;
    }).join("");

    const recent = [...state.checkIns].reverse().slice(0, 10);
    document.getElementById("recent-list").innerHTML = recent.length
      ? `<ul>${recent.map((checkIn) => {
          const venue = venueBySlug(checkIn.slug);
          return `<li><strong>${escapeHtml(venue?.name || checkIn.slug)}</strong> — ${escapeHtml(venue?.city || "")} · +${checkIn.points} points · ${escapeHtml(checkIn.day)}</li>`;
        }).join("")}</ul>`
      : "<p>No check-ins yet. Your first undiscovered place is waiting.</p>";

    document.querySelectorAll("[data-checkin]").forEach((button) => {
      button.addEventListener("click", () => checkIn(button.dataset.checkin));
    });
    document.querySelectorAll("[data-rate]").forEach((button) => {
      button.addEventListener("click", () => rate(button.dataset.rate, Number(button.dataset.stars)));
    });
    document.querySelectorAll("[data-share]").forEach((button) => {
      button.addEventListener("click", () => shareVenue(button.dataset.share));
    });
    document.querySelectorAll("[data-map-provider]").forEach((button) => {
      button.addEventListener("click", () => openInMaps(button.dataset.mapVenue, button.dataset.mapProvider));
    });
  }

  function pointsEarnedToday() {
    return state.checkIns.filter((c) => c.day === todayKey()).reduce((sum, c) => sum + c.points, 0);
  }

  function checkIn(slug) {
    const venue = venueBySlug(slug);
    if (!venue) return;

    const day = todayKey();
    if (state.checkIns.some((c) => c.slug === slug && c.day === day)) {
      toast("You have already scored a check-in there today.");
      return;
    }

    const beforeBadges = new Set(earnedBadges().map((badge) => badge.id));
    const previousVisits = myVisits(slug);
    const wasNeverVisited = visitedPoints(venue) === 0;
    const base = previousVisits === 0 ? venue.bountyPoints : Math.max(5, Math.round(venue.bountyPoints / (previousVisits + 1)));
    const points = Math.max(0, Math.min(base, dailyCap - pointsEarnedToday()));

    state.points += points;
    state.checkIns.push({ slug, day, points, at: new Date().toISOString() });
    state.venueVisitedPoints[slug] = (state.venueVisitedPoints[slug] || 0) + Math.max(5, points);
    if (wasNeverVisited && !state.pioneerVenues.includes(slug)) state.pioneerVenues.push(slug);

    saveState();
    render();

    const newBadges = earnedBadges().filter((badge) => !beforeBadges.has(badge.id));
    toast(newBadges.length
      ? `Checked in at ${venue.name}. +${points} points. Badge earned: ${newBadges.map((b) => b.name).join(", ")}!`
      : `Checked in at ${venue.name}. +${points} points.`);
  }

  function rate(slug, stars) {
    state.ratings[slug] = stars;
    saveState();
    render();
    toast(`Rated ${venueBySlug(slug)?.name || "venue"} ${stars} star${stars === 1 ? "" : "s"}.`);
  }



  function openInMaps(slug, provider) {
    const venue = venueBySlug(slug);
    if (!venue) return;
    const query = encodeURIComponent(`${venue.name} ${venue.area} ${venue.city}`);
    const url = provider === "apple"
      ? `https://maps.apple.com/?q=${query}`
      : `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function venueUrl(slug) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("venue", slug);
    return url.toString();
  }

  async function shareVenue(slug) {
    const venue = venueBySlug(slug);
    if (!venue) return;

    const url = venueUrl(slug);
    const shareData = {
      title: `${venue.name} — City Hotspots`,
      text: `Discover ${venue.name} in ${venue.city} on City Hotspots. Undiscovered places glow first.`,
      url
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast(`Shared ${venue.name}.`);
        return;
      }
      throw new Error("Web Share API unavailable");
    } catch (error) {
      if (error?.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        toast(`Link copied for ${venue.name}.`);
      } catch {
        window.prompt(`Copy this link to ${venue.name}:`, url);
      }
    }
  }

  function openSharedVenue() {
    const slug = new URLSearchParams(window.location.search).get("venue");
    if (!slug || !venueBySlug(slug)) return;

    document.getElementById("filter-city").value = "";
    document.getElementById("filter-category").value = "";
    document.getElementById("filter-search").value = "";
    document.querySelector('[data-tab="discover"]')?.click();
    render();

    window.requestAnimationFrame(() => {
      const card = document.querySelector(`#panel-discover [data-venue-card="${CSS.escape(slug)}"]`);
      if (!card) return;
      card.classList.add("shared-highlight");
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => card.classList.remove("shared-highlight"), 4200);
    });
  }

  function setupTabs() {
    document.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach((item) => item.classList.toggle("active", item === tab));
        document.querySelectorAll(".panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === `panel-${tab.dataset.tab}`);
        });
      });
    });
  }

  function setupAccount() {
    const status = document.getElementById("meta-status");
    const button = document.getElementById("meta-login");

    if (config.metaAppId && config.apiBaseUrl) {
      status.textContent = "Meta login is configured. Continue through Meta’s own consent flow; City Hotspots will verify the result on the backend.";
    } else if (config.metaAppId) {
      status.textContent = "A public Meta App ID is configured, but the backend address is still missing. Login stays disabled until the backend can verify tokens safely.";
      button.disabled = true;
    } else {
      button.disabled = true;
    }

    button.addEventListener("click", () => {
      if (!config.metaAppId || !config.apiBaseUrl) return;
      loadFacebookSdk().then(() => {
        window.FB.login(async (response) => {
          const accessToken = response?.authResponse?.accessToken;
          if (!accessToken) {
            toast("Meta login was cancelled or not completed.");
            return;
          }
          try {
            const result = await fetch(`${config.apiBaseUrl.replace(/\/$/, "")}/auth/meta`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ accessToken })
            });
            if (!result.ok) throw new Error("Backend verification failed");
            toast("Meta account connected.");
          } catch {
            toast("Meta login could not be verified by the backend yet.");
          }
        }, { scope: "public_profile,email" });
      }).catch(() => toast("Meta login could not be loaded."));
    });

    document.getElementById("reset-progress").addEventListener("click", () => {
      if (!confirm("Reset all guest prototype progress in this browser?")) return;
      state = emptyState();
      saveState();
      render();
      toast("Prototype progress reset.");
    });

    document.getElementById("delete-local-data").addEventListener("click", () => {
      if (!confirm("Delete all City Hotspots data saved in this browser?")) return;
      localStorage.removeItem(storageKey);
      state = emptyState();
      render();
      toast("Local City Hotspots data deleted.");
    });
  }

  function loadFacebookSdk() {
    if (window.FB) return Promise.resolve();
    return new Promise((resolve, reject) => {
      window.fbAsyncInit = () => {
        window.FB.init({
          appId: config.metaAppId,
          cookie: true,
          xfbml: false,
          version: config.graphVersion || "v26.0"
        });
        resolve();
      };
      const script = document.createElement("script");
      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";
      script.src = "https://connect.facebook.net/en_GB/sdk.js";
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  fillFilters();
  setupTabs();
  setupAccount();
  ["filter-city", "filter-category", "filter-search"].forEach((id) => {
    document.getElementById(id).addEventListener("input", render);
  });
  render();
  openSharedVenue();
  window.addEventListener("popstate", openSharedVenue);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("service-worker.js").catch(() => {});
    });
  }
})();
