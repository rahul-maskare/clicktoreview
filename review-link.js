// Turns a Google Maps link into a "write a review" link.
// 1) Productmate's public API (the same generator as their web page)
// 2) Backup: read the place ID from a full Maps address
function localReview(u) {
  let d = u; try { d = decodeURIComponent(u); } catch (e) {}
  const m = d.match(/!1s0x([0-9a-f]+):0x([0-9a-f]+)/i);
  if (!m) return '';
  const le = h => h.padStart(16, '0').match(/../g).reverse()
    .map(x => String.fromCharCode(parseInt(x, 16))).join('');
  const id = btoa('\x0a\x12\x09' + le(m[1]) + '\x11' + le(m[2]))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return 'https://search.google.com/local/writereview?placeid=' + id;
}

async function getReviewLink(mapsUrl) {
  try {
    const r = await fetch('https://productmate.com/api/v1/google-review-link', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ maps_url: mapsUrl }),
      signal: AbortSignal.timeout(12000)
    });
    const j = await r.json();
    if (r.ok && /^https:\/\/search\.google\.com\//.test(j.review_url)) return j.review_url;
  } catch (e) { console.warn('Review link API failed:', e); }
  return localReview(mapsUrl);
}
