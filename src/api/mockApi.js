const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8001';

async function request(path, init) {
  const res = await fetch(`${API_BASE}${path}`, init);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

function similarityLabel(score) {
  if (score >= 0.72) return 'Paling Mirip';
  if (score >= 0.60) return 'Mirip';
  return 'Mungkin anda';
}

// Call the real face-search API, returns matched photos
export async function scanFace(base64Image) {
  const blob = await (await fetch(base64Image)).blob(); // data: URL
  const form = new FormData();
  form.append('file', blob, 'face.jpg');
  form.append('radius', '0.50');
  form.append('top_k', '50');
  form.append('collection_name', 'face_embeddings');

  const json = await request('/faces/search-by-face', { method: 'POST', body: form });

  return (json.data ?? []).map((item) => ({
    id: item.photo_face_id,
    filename: item.filename,
    url: item.original_path,
    thumbnail: item.thumbnail_path,
    label: similarityLabel(item.similarity),
    outlet_name: item.outlet_name ?? 'Unknown',
    bounding_box: item.bounding_box,
    price: item.photo_price ?? 0,
  }));
}

// Fetch all units
export async function getUnits() {
  const json = await request('/units/?page=1&limit=100');
  return json.data ?? [];
}

// Fetch outlets for a given unit
export async function getOutletsByUnit(unitId) {
  const json = await request(`/outlets/get-outlets-by-unit/${unitId}`);
  return json.outlets ?? [];
}
