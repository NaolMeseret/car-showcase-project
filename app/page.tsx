"use client"
import { useEffect, useState } from "react"

import { Hero, SearchBar, CustomFilter, CarCard } from "@/components"
import { fuels, yearsOfProduction } from "@/constants"
import { CarProps, HomeProps } from "@/types"
import { fetchCars } from "@/utils"
import { ShowMore } from "@/components"
import Image from "next/image"
export default function Home() {
  const [allCars, setAllCars] = useState<CarProps[]>([])
  const [loading, setLoading] = useState(false)

  // search sates
  const [manufacturer, setManuFacturer] = useState("")
  const [model, setModel] = useState("")
  // filter states
  const [fuel, setFuel] = useState("")
  const [year, setYear] = useState(2022)
  // pagination state
  const [limit, setLimit] = useState(10)
  const getCars = async () => {
    setLoading(true)

    try {
      const result = await fetchCars({
        manufacturer: manufacturer || "",
        year: year || 2022,
        model: model || "",
        limit: limit || 10,
        fuel: fuel || "",
      })
      setAllCars(result)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {}, [manufacturer, model, fuel, year, limit])

  const isDataEmpty = !Array.isArray(allCars) || allCars.length < 0 || !allCars
  return (
    <main className="overflow-visible">
      <Hero />
      <div className="mt-12 padding-x padding-y max-width" id="discover">
        <div className="home__text-container">
          <h1 className="text-4xl font-extrabold">Car Catalogue</h1>
          <p>Explore the cars you might like</p>
        </div>
        <div className="home__filters">
          <SearchBar setManufacturer={setManuFacturer} setModel={setModel} />
          <div className="home__filter-container">
            <CustomFilter
              title="fuel"
              options={fuels}
              setFilter={(option) => setFuel(option.value)}
            />
            <CustomFilter
              title="year"
              options={yearsOfProduction}
              setFilter={(option) =>
                setYear(option.value ? Number(option.value) : 2022)
              }
            />
          </div>
        </div>
        {/* CAR CARD SECTION */}
        {allCars.length > 0 ? (
          <section>
            <div className="home__cars-wrapper">
              {allCars.map((car) => (
                <CarCard
                  car={car}
                  key={`${car.make}-${car.model}-${car.year}-${car.fuel_type}`}
                />
              ))}
            </div>
            {loading && (
              <div className="mt-16 w-full flex-center">
                <Image
                  src="/loader.svg"
                  alt="loader"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
            )}
            <ShowMore pageNumber={limit / 10} isNext={limit > allCars.length} />
          </section>
        ) : (
          <div className="home__error-container">
            <h2 className="text-black text-x1 font-bold">Oops, no results</h2>
            <p>Try changing the search filters to find more cars.</p>
          </div>
        )}
      </div>
    </main>
  )
}
