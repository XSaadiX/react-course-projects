// Offline reverse geocoding for the hosted demo (external geocoding APIs can't be reached here).
// Country from world-atlas polygons + nearest major city from this list.
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";

export const countries = feature(world, world.objects.countries);

const CITIES = `Cairo,EG,30.04,31.24|Alexandria,EG,31.2,29.92|Giza,EG,30.01,31.21|Luxor,EG,25.69,32.64|Aswan,EG,24.09,32.9|Dubai,AE,25.2,55.27|Abu Dhabi,AE,24.45,54.38|Sharjah,AE,25.35,55.42|Riyadh,SA,24.71,46.68|Jeddah,SA,21.49,39.19|Mecca,SA,21.39,39.86|Medina,SA,24.47,39.61|Dammam,SA,26.43,50.1|Doha,QA,25.29,51.53|Kuwait City,KW,29.38,47.99|Manama,BH,26.23,50.59|Muscat,OM,23.59,58.41|Amman,JO,31.95,35.93|Gaza,PS,31.5,34.47|Ramallah,PS,31.9,35.2|Jerusalem,PS,31.77,35.23|Beirut,LB,33.89,35.5|Damascus,SY,33.51,36.29|Baghdad,IQ,33.31,44.36|Istanbul,TR,41.01,28.98|Ankara,TR,39.93,32.86|Tehran,IR,35.69,51.39|Casablanca,MA,33.57,-7.59|Marrakesh,MA,31.63,-8.01|Tunis,TN,36.81,10.18|Algiers,DZ,36.75,3.06|Tripoli,LY,32.89,13.19|Khartoum,SD,15.5,32.56|Nairobi,KE,-1.29,36.82|Lagos,NG,6.52,3.38|Accra,GH,5.6,-0.19|Johannesburg,ZA,-26.2,28.05|Cape Town,ZA,-33.92,18.42|Addis Ababa,ET,9.03,38.74|London,GB,51.51,-0.13|Manchester,GB,53.48,-2.24|Edinburgh,GB,55.95,-3.19|Dublin,IE,53.35,-6.26|Paris,FR,48.86,2.35|Lyon,FR,45.76,4.84|Nice,FR,43.7,7.27|Berlin,DE,52.52,13.4|Munich,DE,48.14,11.58|Frankfurt,DE,50.11,8.68|Marburg,DE,50.81,8.77|Hamburg,DE,53.55,9.99|Amsterdam,NL,52.37,4.9|Brussels,BE,50.85,4.35|Zurich,CH,47.38,8.54|Geneva,CH,46.2,6.14|Vienna,AT,48.21,16.37|Prague,CZ,50.08,14.44|Warsaw,PL,52.23,21.01|Krakow,PL,50.06,19.94|Nysa,PL,50.47,17.33|Budapest,HU,47.5,19.04|Rome,IT,41.9,12.5|Milan,IT,45.46,9.19|Venice,IT,45.44,12.32|Naples,IT,40.85,14.27|Florence,IT,43.77,11.26|Madrid,ES,40.42,-3.7|Barcelona,ES,41.39,2.17|Seville,ES,37.39,-5.98|Valencia,ES,39.47,-0.38|Lisbon,PT,38.72,-9.14|Porto,PT,41.15,-8.61|Athens,GR,37.98,23.73|Copenhagen,DK,55.68,12.57|Oslo,NO,59.91,10.75|Stockholm,SE,59.33,18.07|Helsinki,FI,60.17,24.94|Reykjavik,IS,64.15,-21.94|Moscow,RU,55.76,37.62|Kyiv,UA,50.45,30.52|Bucharest,RO,44.43,26.1|Sofia,BG,42.7,23.32|Belgrade,RS,44.79,20.45|New York,US,40.71,-74.01|Boston,US,42.36,-71.06|Washington,US,38.91,-77.04|Chicago,US,41.88,-87.63|Miami,US,25.76,-80.19|Los Angeles,US,34.05,-118.24|San Francisco,US,37.77,-122.42|Seattle,US,47.61,-122.33|Austin,US,30.27,-97.74|Toronto,CA,43.65,-79.38|Vancouver,CA,49.28,-123.12|Montreal,CA,45.5,-73.57|Mexico City,MX,19.43,-99.13|Havana,CU,23.11,-82.37|Bogota,CO,4.71,-74.07|Lima,PE,-12.05,-77.04|Santiago,CL,-33.45,-70.67|Buenos Aires,AR,-34.6,-58.38|Sao Paulo,BR,-23.55,-46.63|Rio de Janeiro,BR,-22.91,-43.17|Tokyo,JP,35.68,139.69|Osaka,JP,34.69,135.5|Seoul,KR,37.57,126.98|Beijing,CN,39.9,116.41|Shanghai,CN,31.23,121.47|Hong Kong,HK,22.32,114.17|Taipei,TW,25.03,121.57|Singapore,SG,1.35,103.82|Kuala Lumpur,MY,3.14,101.69|Bangkok,TH,13.76,100.5|Jakarta,ID,-6.21,106.85|Bali,ID,-8.34,115.09|Manila,PH,14.6,120.98|Hanoi,VN,21.03,105.85|Delhi,IN,28.61,77.21|Mumbai,IN,19.08,72.88|Bangalore,IN,12.97,77.59|Karachi,PK,24.86,67.01|Lahore,PK,31.55,74.34|Dhaka,BD,23.81,90.41|Sydney,AU,-33.87,151.21|Melbourne,AU,-37.81,144.96|Auckland,NZ,-36.85,174.76`
  .split("|")
  .map((r) => {
    const [name, cc, lat, lng] = r.split(",");
    return { name, cc, lat: +lat, lng: +lng };
  });

function km(a, b) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function inRing(pt, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function countryAt(lat, lng) {
  const pt = [lng, lat];
  for (const f of countries.features) {
    const g = f.geometry;
    if (!g) continue;
    const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    if (polys.some((p) => inRing(pt, p[0]) && !p.slice(1).some((h) => inRing(pt, h)))) return f.properties.name;
  }
  return null;
}

const flag = (cc) => String.fromCodePoint(...cc.toUpperCase().split("").map((c) => 127397 + c.charCodeAt()));

export async function reverseGeocode(lat, lng) {
  await new Promise((r) => setTimeout(r, 250));
  const country = countryAt(lat, lng);
  let best = null, bestD = Infinity;
  CITIES.forEach((c) => {
    const d = km({ lat, lng }, c);
    if (d < bestD) { bestD = d; best = c; }
  });
  if (!country && bestD > 60) return null;
  const near = bestD < 120 ? best : null;
  return {
    city: near ? near.name : "",
    countryName: country || (near ? near.name : ""),
    emoji: near ? flag(near.cc) : "📍",
  };
}
