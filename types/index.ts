import { MouseEventHandler } from "react"

export interface CustomButtonProps {
  title: string
  containerStyles?: string
  handleClick?: MouseEventHandler<HTMLButtonElement>
  btnType?: "button" | "submit"
  textStyles?: string
  rightIcon?: string
  isDisabled?: boolean
}

export interface SearchManuFacturerProps {
  selected: string
  setSelected: (manufacturer: string | null) => void
}

export interface CarProps {
  city_mpg: string
  class: string
  combination_mpg: string
  cylinders: number
  displacement: number
  drive: string
  fuel_type: string
  highway_mpg: string
  make: string
  model: string
  transmission: string
  year: number
}

export interface FilterProps {
  manufacturer?: string
  year?: number
  model?: string
  limit?: number
  fuel?: string
}

export interface HomeProps {
  searchParams: FilterProps
}
export interface OptionProps {
  title: string
  value: string
}
export interface customFilterProps {
  title: string
  options: OptionProps[]
  setFilter: (option: OptionProps) => void
}

export interface ShowMoreProps {
  pageNumber: number
  isNext: boolean
}
