// Gets the Google "write a review" link for a Maps link, using your Apps Script tool.
const API_URL = 'https://script.google.com/macros/s/AKfycbxvgfY2NBqbQM4YlbUDdZC7iIY-oS5LIzfOeq1TUyZo-YJavwvd7o4phY5A_MyhlSOx/exec';

// A full Maps address with one place can be read right here
function localReview(u) {
  let d = u; try { d = decodeURIComponent(u); } catch (e) {}
  const all = new Set([...d.matchAll(/(?:!1s|ftid=)0x([0-9a-f]{1,16}):0x([0-9a-f]{1,16})/gi)].map(m => m[1] + ':' + m[2]));
  if (all.size !== 1) return '';
  const le = h => h.padStart(16, '0').match(/../g).reverse()
    .map(x => String.fromCharCode(parseInt(x, 16))).join('');
  const [a, b] = [...all][0].split(':');
  const id = btoa('\x0a\x12\x09' + le(a) + '\x11' + le(b))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return 'https://search.google.com/local/writereview?placeid=' + id;
}

// Returns { url, name, error }
async function getReviewLink(mapsUrl) {
  const direct = localReview(mapsUrl);
  if (direct) return { url: direct, name: '' };
  try {
    const r = await fetch(API_URL + '?url=' + encodeURIComponent(mapsUrl),
      { signal: AbortSignal.timeout(20000) });
    const j = await r.json();
    if (j.ok && /^https:\/\/(search\.google\.com|g\.page)\//i.test(j.reviewUrl)) return { url: j.reviewUrl, name: j.name || '' };
    return { url: '', error: j.error || 'The tool returned no review link.' };
  } catch (e) {
    console.warn('Review link tool failed:', e);
    return { url: '', error: 'Could not reach your Apps Script. Check that access is set to "Anyone".' };
  }
}
