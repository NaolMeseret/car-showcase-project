"use client"
import { useState } from "react"
import Image from "next/image"
import { SearchManufacturer } from "./"
const SerchButton = ({ otherClasses }: { otherClasses?: string }) => (
  <button type="submit" className={`-ml-3 z-10 ${otherClasses}`}>
    <Image
      src="/magnifying-glass.svg"
      alt="magnifying glass"
      width={40}
      height={40}
      className="object-contain"
    />
  </button>
)
const SearchBar = () => {
  const [manufacturer, setManufacturer] = useState("")
  console.log(manufacturer)

  const handleSearch = () => {}
  return (
    <form className="searchbar" onSubmit={handleSearch}>
      <div className="searchbar__item">
        <SearchManufacturer
          manufacturer={manufacturer}
          setManuFacturer={(value) => setManufacturer(value || "")}
        />
        <SerchButton otherClasses="sm:hidden" />
      </div>
    </form>
  )
}

export default SearchBar
