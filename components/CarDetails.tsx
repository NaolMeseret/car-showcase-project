import Image from "next/image"
import { CarProps } from "@/types"
import { generateCarImageUrl } from "@/utils"

interface CarDetailsProps {
  isOpen: boolean
  closeModal: () => void
  car: CarProps
}

const CarDetails = ({ isOpen, closeModal, car }: CarDetailsProps) => {
  if (!isOpen) return null

  return (
    // Positioned relative to the card, expands downward with auto height
    // left-0 right-0 top-0 so it starts at the card top and grows as needed
    <div className="absolute left-0 right-0 top-0 z-20 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
      {/* Close button */}
      <button
        type="button"
        onClick={closeModal}
        className="absolute top-3 right-3 z-30 p-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-md transition-all hover:scale-110 w-fit"
      >
        <Image
          src="/close.svg"
          alt="close"
          width={16}
          height={16}
          className="object-contain"
        />
      </button>

      {/* Hero image — blue gradient banner */}
      <div className="relative w-full h-36 bg-linear-to-br from-blue-500 to-blue-700 shrink-0">
        <Image
          src={generateCarImageUrl(car)}
          alt={`${car.make} ${car.model}`}
          fill
          priority
          className="object-contain p-2"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 px-4 py-3 bg-white">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`flex-1 relative h-16 rounded-lg overflow-hidden bg-sky-50 border-2 ${
              i === 1 ? "border-blue-500" : "border-transparent"
            }`}
          >
            <Image
              src={generateCarImageUrl(car, "24")}
              alt={`view ${i}`}
              fill
              className="object-contain p-1"
            />
          </div>
        ))}
      </div>

      {/* Specs */}
      <div className="flex flex-col px-4 pb-4 gap-2">
        <h2 className="font-bold text-lg capitalize text-gray-900">
          {car.make} {car.model}
        </h2>

        <div className="flex flex-col divide-y divide-gray-100">
          {Object.entries(car).map(([key, value]) => (
            <div key={key} className="flex justify-between items-center py-2">
              <span className="text-xs text-gray-400 capitalize">
                {key.split("_").join(" ")}
              </span>
              <span className="text-xs font-semibold text-gray-800 capitalize">
                {String(value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CarDetails
