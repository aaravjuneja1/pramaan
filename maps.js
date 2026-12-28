/* Real maps: OpenStreetMap drawn by Leaflet. The map is only a picture of where the site is.
   Where a worker is standing is drawn on their own phone and is never saved. */
const Maps = (() => {
  const DELHI = [28.6139, 77.209];
  const icon = cls => L.divIcon({ className: 'mk ' + cls, html: '<i></i>', iconSize: [30, 30], iconAnchor: cls === 'pin' ? [15, 30] : [15, 15] });
  const metres = (a, b) => { const r = x => x * Math.PI / 180, h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2; return Math.round(2 * 6371e3 * Math.asin(Math.sqrt(h))); };
  const directions = s => `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`;

  /* site: {lat,lng,radius}. me: {lat,lng,acc}. onPick: given when the contractor is choosing the spot. */
  function make(el, { site, radius, me, onPick } = {}) {
    const has = site && site.lat != null;
    const map = L.map(el, { zoomControl: true, attributionControl: true, scrollWheelZoom: false }).setView(has ? [site.lat, site.lng] : DELHI, has ? 17 : 11);
    map.attributionControl.setPrefix(false);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
    let pin = null, ring = null, dot = null, blur = null, r = radius || site?.radius || 150, spot = has ? { lat: site.lat, lng: site.lng } : null;
    function put(p) {
      spot = { lat: p.lat, lng: p.lng };
      if (!pin) {
        pin = L.marker(spot, { icon: icon('pin'), draggable: !!onPick, keyboard: !!onPick }).addTo(map);
        ring = L.circle(spot, { radius: r, color: '#a93518', weight: 2, fillOpacity: .12 }).addTo(map);
        if (onPick) pin.on('dragend', () => { put(pin.getLatLng()); onPick(spot); });
      } else { pin.setLatLng(spot); ring.setLatLng(spot); }
    }
    if (has) put(site);
    if (onPick) map.on('click', e => { put(e.latlng); onPick(spot); });
    function here(p) {
      if (!p) return;
      if (!dot) { blur = L.circle(p, { radius: p.acc || 0, color: '#1d5fd1', weight: 1, fillOpacity: .1 }).addTo(map); dot = L.marker(p, { icon: icon('me'), keyboard: false }).addTo(map); } else { dot.setLatLng(p); blur.setLatLng(p).setRadius(p.acc || 0); }
    }
    const fit = () => { if (dot && ring) map.fitBounds(ring.getBounds().extend(dot.getLatLng()), { padding: [30, 30], maxZoom: 18 }); else if (ring) map.fitBounds(ring.getBounds(), { padding: [20, 20], maxZoom: 18 }); };
    if (me) here(me);
    setTimeout(() => { if (el.isConnected) { map.invalidateSize(); fit(); } }, 60);
    return { map, here, fit, get spot() { return spot; }, move(p) { put(p); map.setView(p, Math.max(map.getZoom(), 17)); }, size(m) { if (m === r) return; r = m; ring?.setRadius(m); fit(); } };
  }
  return { make, metres, directions };
})();
