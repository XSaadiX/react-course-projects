// Offline stand-in: external geocoding can't be reached from the hosted demo.
export async function getAddress({ latitude, longitude }) {
  return {
    locality: `Near ${latitude.toFixed(3)}, ${longitude.toFixed(3)}`,
    city: "",
    postcode: "",
    countryName: "",
  };
}
