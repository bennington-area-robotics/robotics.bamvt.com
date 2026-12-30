---
last_modified_at: 2026-12-30T21:21:13Z
layout: default
nav_section: /events/
redirect_from:
  - /seasons/biobuzz/events/map/
title: Northeast FTC Events and Teams Map, 2026–2027
season: "2026-2027"
description: Map of 2026–2027 BIOBUZZ FIRST Tech Challenge events and teams in New England, New York, and New Jersey, with distances from Bennington, Vermont.
---
{% assign ftc = site.data.ftc_events["2026-2027"] %}
{% assign ftc_teams = site.data.ftc_teams["2026-2027"] %}

# Northeast FTC Events and Teams Map

[All events](/events/)

This map shows {{ ftc.events | size }} FIRST Tech Challenge events in New England, New York, and New Jersey for the 2026–2027 BIOBUZZ season. Distances are straight-line miles from Bennington; driving distances are longer. The map starts with events within 200 miles; change **Within** to see the rest. Click or tap a dot for dates, locations, and links to each event's page. Event details come from FIRST's [FTC Events API](https://ftc-events.firstinspires.org/services/API){:target="_blank"}. This site checks for updates nightly, and the event list last changed on {{ ftc.retrieved | date: "%B %-d, %Y" }}. Confirm dates and registration with each event before planning travel: league meets and league tournaments are generally limited to teams in that league, and qualifiers may give priority to teams from their own region.

Turn on **Show teams** (or open [this link](#teams)) to add the {{ ftc_teams.teams | size }} teams that FIRST lists in the same states for this season, also from the FTC Events API (list last changed {{ ftc_teams.retrieved | date: "%B %-d, %Y" }}). FIRST lists each team's town rather than an address, so teams appear at the center of their town. Click or tap a team dot to list the teams there.

<style>
.event-map-filters { display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; margin: 1.25rem 0 0.75rem; font-size: 0.9rem; }
.event-map-filters fieldset { border: 1px solid var(--border); border-radius: 4px; padding: 0.4rem 0.75rem 0.55rem; margin: 0; }
.event-map-filters legend { font-weight: 600; padding: 0 0.25rem; color: var(--heading); }
.event-map-filters label { display: inline-flex; align-items: center; gap: 0.3rem; margin-right: 0.75rem; white-space: nowrap; }
.event-map-filters select { font: inherit; }
.event-swatch { display: inline-block; width: 0.8rem; height: 0.8rem; border-radius: 50%; border: 1px solid rgba(0,0,0,0.35); }
#event-map { height: 34rem; max-height: 75vh; border: 1px solid var(--border); border-radius: 4px; z-index: 0; }
.event-map-count { margin: 0.6rem 0 0.4rem; color: var(--muted); font-size: 0.9rem; }
.event-map-credit { margin: 0 0 1.5rem; color: var(--muted); font-size: 0.8rem; }
.event-map-popup { font-size: 0.85rem; line-height: 1.35; }
.event-map-popup h4 { margin: 0 0 0.15rem; font-size: 0.9rem; color: var(--heading); }
.event-map-popup ul { margin: 0.35rem 0 0; padding-left: 1rem; }
.event-map-popup li { margin-bottom: 0.4rem; }
.event-pop + .event-pop { margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid var(--border); }
.event-pop h4 .event-swatch { margin-right: 0.3rem; vertical-align: -0.05rem; }
.event-pop-place { margin-top: 0.3rem; color: var(--muted); }
.event-pop-shared { margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid var(--border); }
.event-pop-links { margin-top: 0.3rem; }
.event-map-list { font-size: 0.88rem; width: 100%; }
.event-map-list td.when, .event-map-list td.miles { white-space: nowrap; }
.event-map-list td.miles { text-align: right; }
.event-map-list tbody tr { cursor: pointer; }
.event-map-list .event-type { display: inline-flex; align-items: center; gap: 0.3rem; white-space: nowrap; }
.event-map-list .event-place { color: var(--muted); font-size: 0.82rem; }
.event-team-swatch { display: inline-block; width: 0.8rem; height: 0.8rem; border-radius: 50%; border: 2px solid #1d3557; background: white; }
.event-map-list .team-number { font-variant-numeric: tabular-nums; white-space: nowrap; }
#team-list-section[hidden] { display: none; }
.event-map-ours { display: inline-block; padding: 0 0.35rem; border-radius: 3px; background: #fff3c4; color: #5a4500; font-size: 0.72rem; font-weight: 700; white-space: nowrap; }
</style>

<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">

<form class="event-map-filters" id="event-map-filters" onsubmit="return false">
  <fieldset id="filter-types"><legend>Event type</legend></fieldset>
  <fieldset id="filter-states"><legend>State</legend></fieldset>
  <fieldset><legend>Distance and dates</legend>
    <label>Within
      <select id="filter-distance">
        <option value="">any distance</option>
        <option value="50">50 miles</option>
        <option value="100">100 miles</option>
        <option value="150">150 miles</option>
        <option value="200" selected>200 miles</option>
        <option value="300">300 miles</option>
      </select>
    </label>
    <label><input type="checkbox" id="filter-past"> Include past events</label>
  </fieldset>
  <fieldset><legend>Teams</legend>
    <label><input type="checkbox" id="filter-teams"> <span class="event-team-swatch"></span> Show teams</label>
    <label><input type="checkbox" id="filter-rookies"> New this season only</label>
  </fieldset>
</form>

<div id="event-map" role="region" aria-label="Map of northeast FTC events and teams"></div>
<p class="event-map-count" id="event-map-count" aria-live="polite"></p>
<p class="event-map-credit">Event and team data: <a href="https://ftc-events.firstinspires.org/services/API" target="_blank">FIRST Tech Challenge Events API</a>, last changed {% if ftc.retrieved == ftc_teams.retrieved %}{{ ftc.retrieved | date: "%B %-d, %Y" }}{% else %}{{ ftc.retrieved | date: "%B %-d, %Y" }} (events) and {{ ftc_teams.retrieved | date: "%B %-d, %Y" }} (teams){% endif %}. Venue and town locations: &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap contributors</a>, available under the Open Database License, via Nominatim. Map tiles: &copy; OpenStreetMap contributors.</p>

## Event List {#event-list}

<div class="table-scroll" tabindex="0">
<table class="event-map-list">
  <thead><tr><th>Date</th><th>Event</th><th>Type</th><th>Miles</th></tr></thead>
  <tbody id="event-map-rows"></tbody>
</table>
</div>

<section id="team-list-section" hidden markdown="1">

## Team List {#team-list}

Teams matching the state and distance filters, nearest first. Distances are measured to the center of each team's town.

<div class="table-scroll" tabindex="0">
<table class="event-map-list">
  <thead><tr><th>Team</th><th>Name</th><th>Town</th><th>Rookie year</th><th>Miles</th></tr></thead>
  <tbody id="team-map-rows"></tbody>
</table>
</div>

</section>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
(function () {
  var data = {{ ftc | jsonify }};
  var teamData = {{ ftc_teams | jsonify }};
  var ourTeams = [18650, 32473];
  // FTC codes of events on our own calendar (_data/events.yml) for this season,
  // leaving out other Vermont events listed with attending: false.
  {%- assign our_season = site.data.events.seasons | where: "id", ftc.season | first -%}
  {%- assign our_events = our_season.events | where_exp: "e", "e.attending != false" -%}
  {%- assign our_codes = our_events | map: "ftc" | compact %}
  var ours = {{ our_codes | jsonify }};
  var home = { name: 'Bennington, VT', lat: 42.8781, lon: -73.1968 };
  var types = [
    { name: 'Qualifier', color: '#e63946', on: true },
    { name: 'Super Qualifier', color: '#f4a261', on: true },
    { name: 'Championship', color: '#405c85', on: true },
    { name: 'Premier Event', color: '#1d3557', on: true },
    { name: 'Scrimmage', color: '#2a9d8f', on: true },
    { name: 'League Meet', color: '#9b72cf', on: false },
    { name: 'League Tournament', color: '#5e3c99', on: false },
    { name: 'Kickoff', color: '#999999', on: false },
    { name: 'Demo', color: '#b08968', on: false }
  ];
  var typeColor = {}, typeRank = {};
  types.forEach(function (t, i) { typeColor[t.name] = t.color; typeRank[t.name] = i; });
  var states = ['VT', 'NH', 'ME', 'MA', 'CT', 'RI', 'NY', 'NJ'];
  // Covered events are all in Eastern time; keep same-day events visible until local midnight there.
  var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
  var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function parse(d) { var p = d.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function md(d) { return (d.getMonth() + 1) + '/' + d.getDate(); }
  function when(e) {
    var s = parse(e.start), f = parse(e.end);
    var text = days[s.getDay()] + ' ' + md(s);
    if (e.end !== e.start) text += '–' + days[f.getDay()] + ' ' + md(f);
    return text + '/' + f.getFullYear();
  }
  function miles(lat, lon) {
    var r = Math.PI / 180, a = Math.sin((lat - home.lat) * r / 2), b = Math.sin((lon - home.lon) * r / 2);
    var h = a * a + Math.cos(home.lat * r) * Math.cos(lat * r) * b * b;
    return 3958.8 * 2 * Math.asin(Math.sqrt(h));
  }
  function swatch(type) {
    return '<span class="event-swatch" style="background:' + typeColor[type] + '"></span>';
  }

  var events = data.events.filter(function (e) { return e.lat != null; });
  events.forEach(function (e) {
    e.miles = miles(e.lat, e.lon);
    e.key = e.lat.toFixed(3) + ',' + e.lon.toFixed(3);
    e.ours = ours.indexOf(e.code) >= 0;
    if (!(e.type in typeColor)) { typeColor[e.type] = '#666666'; typeRank[e.type] = 99; }
  });

  var rookieYear = +data.season.slice(0, 4);
  var teams = teamData.teams.filter(function (t) { return teamData.places[t.place]; });
  teams.forEach(function (t) {
    var ll = teamData.places[t.place];
    t.lat = ll[0]; t.lon = ll[1];
    t.miles = miles(t.lat, t.lon);
    t.key = t.lat.toFixed(3) + ',' + t.lon.toFixed(3);
    t.ours = ourTeams.indexOf(t.number) >= 0;
  });
  teams.sort(function (a, b) { return a.miles - b.miles || a.number - b.number; });

  var typeBox = document.getElementById('filter-types');
  types.forEach(function (t) {
    if (!events.some(function (e) { return e.type === t.name; })) return;
    typeBox.insertAdjacentHTML('beforeend', '<label><input type="checkbox" name="type" value="' + esc(t.name) + '"' +
      (t.on ? ' checked' : '') + '> ' + swatch(t.name) + esc(t.name) + '</label>');
  });
  var stateBox = document.getElementById('filter-states');
  states.forEach(function (s) {
    if (!events.some(function (e) { return e.state === s; }) && !teams.some(function (t) { return t.state === s; })) return;
    stateBox.insertAdjacentHTML('beforeend', '<label><input type="checkbox" name="state" value="' + s + '" checked> ' + s + '</label>');
  });

  var map = L.map('event-map', { scrollWheelZoom: false }).setView([42.6, -73.5], 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors'
  }).addTo(map);
  map.on('focus', function () { map.scrollWheelZoom.enable(); });
  map.on('blur', function () { map.scrollWheelZoom.disable(); });
  // A trackpad pinch (or Ctrl + wheel) arrives as a wheel event with ctrlKey set, and would
  // zoom the whole page. Zoom the map instead, clicked or not; plain scrolling still moves
  // the page. Whole levels only, because the map tiles blur in between.
  var pinch = { levels: 0, at: null, busy: false, idle: null };
  function pinchZoom() {
    var step = Math.trunc(pinch.levels);
    if (pinch.busy || !step) return;
    pinch.levels -= step;
    var zoom = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), map.getZoom() + step));
    if (zoom === map.getZoom()) return;
    pinch.busy = true;
    map.setZoomAround(pinch.at, zoom);
  }
  map.on('zoomstart', function () { pinch.busy = true; });
  map.on('zoomend', function () { pinch.busy = false; setTimeout(pinchZoom, 0); });
  map.getContainer().addEventListener('wheel', function (ev) {
    if (!ev.ctrlKey) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    // One level per 40px of pinch, and at most one per event so a mouse wheel notch is one level.
    pinch.levels += Math.max(-1, Math.min(1, -ev.deltaY * (ev.deltaMode ? 40 : 1) / 40));
    pinch.at = map.mouseEventToContainerPoint(ev);
    clearTimeout(pinch.idle);
    pinch.idle = setTimeout(function () { pinch.levels = Math.trunc(pinch.levels); }, 300);
    pinchZoom();
  }, { capture: true, passive: false });
  L.marker([home.lat, home.lon], { title: home.name, zIndexOffset: 1000 }).addTo(map)
    .bindPopup('<div class="event-map-popup"><h4>Bennington Area Robotics</h4>Bennington, VT</div>');
  // Teams sit in a pane below the event markers so events stay clickable.
  map.createPane('teams').style.zIndex = 390;
  var teamLayer = L.layerGroup().addTo(map);
  var layer = L.layerGroup().addTo(map);
  var markers = {}, teamMarkers = {};

  function checked(name) {
    return Array.prototype.map.call(document.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; });
  }

  // Venue, address, and distance: supporting detail beneath the event name.
  function placeOf(e) {
    var street = [e.address, e.city + ', ' + e.state].filter(Boolean).join(', ');
    return (e.venue ? esc(e.venue) + '<br>' : '') + esc(street) + ' · ' + Math.round(e.miles) + ' mi' +
      (e.location_approximate ? '<br><em>Approximate location (city only)</em>' : '');
  }

  function popupEvent(e, place) {
    var links = '<a href="' + esc(e.ftc_events_url) + '" target="_blank">FTC event page</a>';
    if (e.website) links += ' · <a href="' + esc(e.website) + '" target="_blank">Event website</a>';
    return '<div class="event-pop"><h4>' + swatch(e.type) + esc(e.name) +
      (e.ours ? ' <span class="event-map-ours">On our calendar</span>' : '') + '</h4>' + esc(when(e)) + ' · ' + esc(e.type) +
      (e.remote ? ' (remote)' : e.hybrid ? ' (hybrid)' : '') +
      (place ? '<div class="event-pop-place">' + place + '</div>' : '') +
      '<div class="event-pop-links">' + links + '</div></div>';
  }

  // Dots carry no hover tooltip: the click popup holds the details, and a thicker
  // outline on hover shows that the dot can be clicked.
  function hoverOutline(m) {
    var w = m.options.weight;
    m.on('mouseover', function () { m.setStyle({ weight: w + 2 }); });
    m.on('mouseout', function () { m.setStyle({ weight: w }); });
  }

  function teamUrl(t) { return 'https://ftc-events.firstinspires.org/' + rookieYear + '/team/' + t.number; }

  function popupTown(place, list) {
    return '<div class="event-pop"><h4>' + esc(place) + ' · ' + Math.round(list[0].miles) + ' mi</h4>' +
      list.length + (list.length === 1 ? ' team' : ' teams') + '<ul>' + list.map(function (t) {
        return '<li><a href="' + teamUrl(t) + '" target="_blank">' + t.number + '</a> ' + esc(t.name) +
          ' <span class="event-place">since ' + t.rookie_year + '</span></li>';
      }).join('') + '</ul></div>';
  }

  function renderTeams(showStates, maxMiles) {
    var on = document.getElementById('filter-teams').checked;
    var rookies = document.getElementById('filter-rookies').checked;
    var shown = !on ? [] : teams.filter(function (t) {
      return showStates.indexOf(t.state) >= 0 && t.miles <= maxMiles && (!rookies || t.rookie_year >= rookieYear);
    });
    teamLayer.clearLayers();
    teamMarkers = {};
    // Group by location, not town name: FIRST lists some neighboring or alternate names
    // (Manchester and Manchester Center) that share a town center, and separate dots
    // there would hide one another. The popup still lists each name's teams separately.
    var spots = {};
    shown.forEach(function (t) { (spots[t.key] = spots[t.key] || []).push(t); });
    Object.keys(spots).forEach(function (key) {
      var list = spots[key], first = list[0], places = {};
      list.forEach(function (t) { (places[t.place] = places[t.place] || []).push(t); });
      var mine = list.some(function (t) { return t.ours; });
      var m = L.circleMarker([first.lat, first.lon], {
        pane: 'teams', radius: Math.min(16, 4 + Math.sqrt(list.length) * 2.2), color: mine ? '#e9b600' : '#1d3557',
        weight: mine ? 4 : 2, fillColor: 'white', fillOpacity: 0.85
      }).bindPopup('<div class="event-map-popup">' + Object.keys(places).map(function (place) {
        return popupTown(place, places[place]);
      }).join('') + '</div>', { maxWidth: 320 });
      hoverOutline(m);
      m.addTo(teamLayer);
      teamMarkers[key] = m;
    });
    document.getElementById('team-list-section').hidden = !on;
    document.getElementById('team-map-rows').innerHTML = shown.map(function (t) {
      return '<tr data-key="' + t.key + '"><td class="team-number"><a href="' + teamUrl(t) + '" target="_blank">' +
        t.number + '</a></td><td>' + esc(t.name) + (t.ours ? ' <span class="event-map-ours">Our team</span>' : '') +
        '</td><td>' + esc(t.place) + '</td><td>' + t.rookie_year + '</td><td class="miles">' + Math.round(t.miles) + '</td></tr>';
    }).join('') || '<tr><td colspan="5">No teams match these filters.</td></tr>';
    return { teams: shown.length, spots: Object.keys(spots).length, points: shown };
  }

  function render(fit) {
    var showTypes = checked('type'), showStates = checked('state');
    var maxMiles = +document.getElementById('filter-distance').value || Infinity;
    var past = document.getElementById('filter-past').checked;
    var shown = events.filter(function (e) {
      return showTypes.indexOf(e.type) >= 0 && showStates.indexOf(e.state) >= 0 &&
        e.miles <= maxMiles && (past || e.end >= today);
    });

    layer.clearLayers();
    markers = {};
    var groups = {};
    shown.forEach(function (e) { (groups[e.key] = groups[e.key] || []).push(e); });
    Object.keys(groups).forEach(function (key) {
      var list = groups[key];
      var mine = list.some(function (e) { return e.ours; });
      var lead = list.slice().sort(function (a, b) { return typeRank[a.type] - typeRank[b.type]; })[0];
      var first = list[0];
      // Events can share coordinates but use different buildings; give each its own venue then.
      var sameVenue = list.every(function (e) { return e.venue === first.venue && e.address === first.address; });
      var m = L.circleMarker([first.lat, first.lon], {
        radius: list.length > 1 ? 9 : 7, color: mine ? '#e9b600' : '#222', weight: mine ? 4 : 1,
        fillColor: typeColor[lead.type], fillOpacity: 0.9
      }).bindPopup('<div class="event-map-popup">' + (list.length === 1 ? popupEvent(first, placeOf(first)) :
        list.map(function (e) { return popupEvent(e, sameVenue ? '' : placeOf(e)); }).join('') +
        (sameVenue ? '<div class="event-pop-place event-pop-shared">' + placeOf(first) + '</div>' : '')) +
        '</div>', { maxWidth: 320 });
      hoverOutline(m);
      m.addTo(layer);
      markers[key] = m;
    });

    var rows = shown.map(function (e, i) {
      return '<tr data-key="' + e.key + '"><td class="when">' + esc(when(e)) + '</td><td><a href="' + esc(e.ftc_events_url) +
        '" target="_blank">' + esc(e.name) + '</a>' +
        (e.ours ? ' <span class="event-map-ours">On our calendar</span>' : '') + '<br><span class="event-place">' + esc([e.venue, e.city, e.state].filter(Boolean).join(', ')) +
        '</span></td><td><span class="event-type">' + swatch(e.type) + esc(e.type) + '</span></td><td class="miles">' +
        Math.round(e.miles) + '</td></tr>';
    });
    document.getElementById('event-map-rows').innerHTML = rows.join('') ||
      '<tr><td colspan="4">No events match these filters.</td></tr>';
    var t = renderTeams(showStates, maxMiles);
    document.getElementById('event-map-count').textContent = 'Showing ' + shown.length + ' of ' + events.length + ' events' +
      (document.getElementById('filter-teams').checked ? ' and ' + t.teams + ' teams in ' + t.spots + ' places (white circles, sized by team count)' : '') +
      '. Larger event circles mark venues with more than one event; gold rings mark our events and teams.';

    var points = shown.concat(t.points);
    if (fit && points.length) {
      var bounds = L.latLngBounds(points.map(function (e) { return [e.lat, e.lon]; })).extend([home.lat, home.lon]);
      map.fitBounds(bounds, { padding: [20, 20], maxZoom: 10 });
    }
  }

  document.getElementById('event-map-filters').addEventListener('change', function () { render(true); });
  document.getElementById('event-map-rows').addEventListener('click', function (ev) {
    if (ev.target.closest('a')) return;
    var row = ev.target.closest('tr[data-key]');
    var m = row && markers[row.getAttribute('data-key')];
    if (!m) return;
    document.getElementById('event-map').scrollIntoView({ behavior: 'smooth', block: 'center' });
    map.setView(m.getLatLng(), Math.max(map.getZoom(), 9));
    m.openPopup();
  });
  document.getElementById('team-map-rows').addEventListener('click', function (ev) {
    if (ev.target.closest('a')) return;
    var row = ev.target.closest('tr[data-key]');
    var m = row && teamMarkers[row.getAttribute('data-key')];
    if (!m) return;
    document.getElementById('event-map').scrollIntoView({ behavior: 'smooth', block: 'center' });
    map.setView(m.getLatLng(), Math.max(map.getZoom(), 10));
    m.openPopup();
  });
  // /events/map/#teams opens the map with the teams layer on.
  function teamsFromHash() {
    if (/\bteams\b/.test(location.hash)) document.getElementById('filter-teams').checked = true;
  }
  window.addEventListener('hashchange', function () { teamsFromHash(); render(true); });
  teamsFromHash();
  render(true);
})();
</script>
