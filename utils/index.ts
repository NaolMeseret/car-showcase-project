export async function fetchCars() {
  const headers = {
    "x-rapidapi-key": "f7c6debef0msh3939695d1eb2a55p1cb241jsne14115daf27d",
    "x-rapidapi-host": "cars-by-api-ninjas.p.rapidapi.com",
    "Content-Type": "application/json",
  }
  // by default its GET request(method)
  const response = await fetch(
    "https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?model=corolla",
    {
      headers: headers,
    },
  )
  const result = await response.json()
  return result
}
export const calculateCarRent = (city_mpg: number | string, year: number) => {
  const basePricePerDay = 50
  const mileageFactor = 0.1
  const ageFactor = 0.05

  // fallback mpg value
  const mpg = typeof city_mpg === "number" ? city_mpg : 25

  const mileageRate = mpg * mileageFactor
  const ageRate = (new Date().getFullYear() - year) * ageFactor

  const rentalRatePerDay = basePricePerDay + mileageRate + ageRate

  return rentalRatePerDay.toFixed(0)
}
