// Higher-education institutions in the Athens area (Attica), hardcoded for now.
// Sources: Wikipedia "List of universities in Greece" (public universities and their cities),
// the Wikipedia pages of each institution (existence and most coordinates), and the official
// sites acg.edu, nyc.gr, bca.edu.gr, ist.edu.gr, cityunity.gr, aspete.gr (existence checked).
// Mediterranean College and Metropolitan College were confirmed through studyingreece.gr and
// Times Higher Education. Coordinates are the main campus; a few (colleges, academies, ASPETE)
// are approximate to the neighbourhood. "Athens Tech College" was left out: its site is offline.

export type University = {
  id: string
  name: string
  short: string
  type: 'public' | 'private'
  lat: number
  lng: number
}

export const UNIVERSITIES: University[] = [
  // Public
  { id: 'nkua', name: 'National and Kapodistrian University of Athens', short: 'NKUA', type: 'public', lat: 37.9689, lng: 23.7809 },
  { id: 'ntua', name: 'National Technical University of Athens', short: 'NTUA', type: 'public', lat: 37.9786, lng: 23.7869 },
  { id: 'aueb', name: 'Athens University of Economics and Business', short: 'AUEB', type: 'public', lat: 37.9939, lng: 23.7323 },
  { id: 'unipi', name: 'University of Piraeus', short: 'UniPi', type: 'public', lat: 37.9419, lng: 23.6529 },
  { id: 'panteion', name: 'Panteion University of Social and Political Sciences', short: 'Panteion', type: 'public', lat: 37.9625, lng: 23.7129 },
  { id: 'aua', name: 'Agricultural University of Athens', short: 'AUA', type: 'public', lat: 37.9839, lng: 23.7056 },
  { id: 'hua', name: 'Harokopio University of Athens', short: 'HUA', type: 'public', lat: 37.9614, lng: 23.701 },
  { id: 'uniwa', name: 'University of West Attica', short: 'UniWA', type: 'public', lat: 38.0033, lng: 23.6811 },
  { id: 'asfa', name: 'Athens School of Fine Arts', short: 'ASFA', type: 'public', lat: 37.962, lng: 23.689 },
  { id: 'aspete', name: 'School of Pedagogical and Technological Education', short: 'ASPETE', type: 'public', lat: 38.0447, lng: 23.8004 },
  { id: 'army', name: 'Hellenic Army Academy', short: 'Evelpidon', type: 'public', lat: 37.8422, lng: 23.8122 },
  { id: 'navy', name: 'Hellenic Naval Academy', short: 'Naval Academy', type: 'public', lat: 37.9342, lng: 23.6281 },
  { id: 'airforce', name: 'Hellenic Air Force Academy', short: 'Icarus', type: 'public', lat: 38.105, lng: 23.787 },
  // Private
  { id: 'acg', name: 'The American College of Greece (Deree)', short: 'ACG', type: 'private', lat: 38.0006, lng: 23.817 },
  { id: 'hau', name: 'Hellenic American University', short: 'HAU', type: 'private', lat: 37.9818, lng: 23.7374 },
  { id: 'alba', name: 'ALBA Graduate Business School', short: 'ALBA', type: 'private', lat: 37.9877, lng: 23.7633 },
  { id: 'mediterranean', name: 'Mediterranean College', short: 'MC', type: 'private', lat: 37.984, lng: 23.734 },
  { id: 'metropolitan', name: 'Metropolitan College', short: 'Metropolitan', type: 'private', lat: 37.9815, lng: 23.7334 },
  { id: 'nyc', name: 'New York College', short: 'NYC', type: 'private', lat: 37.9826, lng: 23.7324 },
  { id: 'bca', name: 'BCA College', short: 'BCA', type: 'private', lat: 37.9886, lng: 23.733 },
  { id: 'ist', name: 'IST College', short: 'IST', type: 'private', lat: 37.9716, lng: 23.7266 },
  { id: 'cityunity', name: 'City Unity College', short: 'CUC', type: 'private', lat: 37.9825, lng: 23.7305 },
]
