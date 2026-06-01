// "use client"

import { CarProps, FilterProps } from "@/types"

// Minimal `process.env` declaration for environments where Node types aren't loaded
declare const process: { env: { NEXT_PUBLIC_IMAGIN_API_KEY?: string } }
/*
export async function fetchCars() {
  const headers = {
    "x-rapidapi-key": "f7c6debef0msh3939695d1eb2a55p1cb241jsne14115daf27d",
    "x-rapidapi-host": "cars-by-api-ninjas.p.rapidapi.com",
    "Content-Type": "application/json",
  }
  // by default its GET request(method)
  const response = await fetch(
    "https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?model=carrera",
    {
      headers: headers,
    },
  )
  const result = await response.json()
  return result
}
  */

export async function fetchCars(filters: FilterProps) {
  const { manufacturer, year, model, limit, fuel } = filters
  const headers = {
    "x-rapidapi-key": "f7c6debef0msh3939695d1eb2a55p1cb241jsne14115daf27d",
    "x-rapidapi-host": "cars-by-api-ninjas.p.rapidapi.com",
    "Content-Type": "application/json",
  }
  // by default its GET request(method)
  const response = await fetch(
    `https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?make=${manufacturer}&model=${model}&year=${year}&fuel_type=${fuel}&limit=${limit}`,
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

export const generateCarImageUrl = (car: CarProps, angle?: string) => {
  const url = new URL("https://cdn.imagin.studio/getimage")
  const { make, model, year } = car

  url.searchParams.append(
    "customer",
    process.env.NEXT_PUBLIC_IMAGIN_API_KEY || "",
  )
  url.searchParams.append("make", make)
  url.searchParams.append("modelFamily", model.split(" ")[0])
  url.searchParams.append("zoomType", "fullscreen")
  url.searchParams.append("modelYear", `${year}`)
  // url.searchParams.append('zoomLevel', zoomLevel);
  url.searchParams.append("angle", angle || "front")

  return `${url}`
}

export const updateSearchParams = (type: string, value: string) => {
  const searchParams = new URLSearchParams(window.location.search)

  searchParams.set(type, value)

  const newPathname = `${window.location.pathname}?${searchParams.toString()}`

  return newPathname
}
