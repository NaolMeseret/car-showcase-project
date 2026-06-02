"use client"
import { useState } from "react"
import React from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { SearchManufacturer } from "./"

const SearchButton = ({ otherClasses }: { otherClasses?: string }) => (
  <button type="submit" className={`-ml-3 z-10 ${otherClasses}`}>
    <Image
      src="/magnifying-glass.svg"
      alt="magnifying glass"
      width={40}
      height={40}
      className="object-contain cursor-pointer"
    />
  </button>
)

const SearchBar = ({
  setManufacturer,
  setModel,
}: {
  setManufacturer: (value: string) => void
  setModel: (value: string) => void
}) => {
  const [searchManufacturer, setSearchManufacturer] = useState("")
  const [searchModel, setSearchModel] = useState("")
  const router = useRouter()

  const updateSearchParams = (model: string, manufacturer: string) => {
    const searchParams = new URLSearchParams(window.location.search)
    if (model) {
      searchParams.set("model", model.toLowerCase())
    } else {
      searchParams.delete("model")
    }
    if (manufacturer) {
      searchParams.set("manufacturer", manufacturer.toLowerCase())
    } else {
      searchParams.delete("manufacturer")
    }
    const newPathname = `${window.location.pathname}?${searchParams.toString()}`
    router.push(newPathname)
  }

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (searchManufacturer.trim() === "" && searchModel.trim() === "") {
      return alert("Please enter a manufacturer or model to search.")
    }

    updateSearchParams(searchModel, searchManufacturer)
  }

  return (
    <form className="searchbar" onSubmit={handleSearch}>
      {/* Manufacturer input */}
      <div className="searchbar__item">
        <SearchManufacturer
          selected={searchManufacturer}
          setSelected={(value) => setSearchManufacturer(value || "")}
        />
        {/* Small screens only — search button after manufacturer */}
        <SearchButton otherClasses="sm:hidden" />
      </div>

      {/* Model input */}
      <div className="searchbar__item">
        <Image
          src="/model-icon.png"
          alt="car model"
          width={25}
          height={25}
          className="absolute w-[20px] h-[20px] ml-4"
        />
        <input
          type="text"
          name="model"
          value={searchModel}
          onChange={(e) => setSearchModel(e.target.value)}
          placeholder="Tiguan"
          className="searchbar__input"
        />
        {/* Small screens only — search button after model */}
        <SearchButton otherClasses="sm:hidden" />
      </div>

      {/* Large screens only — single search button after model input */}
      <SearchButton otherClasses="hidden sm:block" />
    </form>
  )
}

export default SearchBar
