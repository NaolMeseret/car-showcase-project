import Image from "next/image"
import { CarProps } from "@/types"

interface CarDetailsProps {
  isOpen: boolean
  closeModal: () => void
  car: CarProps
}

const CarDetails = ({ isOpen, closeModal, car }: CarDetailsProps) => {
  if (!isOpen) return null

  // const carSpecs = Object.entries(car)

  return (
    <div className="absolute inset-0 z-10 bg-white rounded-2xl p-4 overflow-y-auto flex flex-col gap-3 mt-10">
      {/* Close button */}
      <button
        type="button"
        onClick={closeModal}
        className="absolute top-2 right-2 p-1.5 bg-white hover:bg-blue-100 rounded-full transition-colors z-100"
      >
        <Image
          src="/close.svg"
          alt="close"
          width={16}
          height={16}
          className="object-contain"
        />
      </button>

      {/* Hero image */}
      <div className="relative w-full h-28 bg-linear-to-br from-blue-400 to-blue-700 rounded-xl overflow-hidden">
        <Image
          src="/hero.png"
          alt={`${car.make} ${car.model}`}
          fill
          priority
          className="object-contain"
        />
      </div>
    </div>
  )
}

export default CarDetails
