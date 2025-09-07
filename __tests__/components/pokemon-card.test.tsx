"use client"

import { render, screen, fireEvent } from "@testing-library/react"
import { PokemonCard } from "../../components/pokemon/pokemon-card"
import type { PokemonListItem } from "../../types/pokemon"
import jest from "jest" // Import jest to declare the variable

// Mock the pokemonApi
jest.mock("../../services/pokemonApi", () => ({
  pokemonApi: {
    extractPokemonIdFromUrl: jest.fn((url: string) => {
      const matches = url.match(/\/pokemon\/(\d+)\//)
      return matches ? Number.parseInt(matches[1], 10) : 0
    }),
    getPokemonImageUrl: jest.fn((id: number) => `https://example.com/pokemon/${id}.png`),
    formatPokemonName: jest.fn((name: string) => name.charAt(0).toUpperCase() + name.slice(1)),
  },
}))

describe("PokemonCard", () => {
  const mockPokemon: PokemonListItem = {
    name: "bulbasaur",
    url: "https://pokeapi.co/api/v2/pokemon/1/",
  }

  const mockOnClick = jest.fn()

  beforeEach(() => {
    mockOnClick.mockClear()
  })

  it("renders Pokemon card with correct information", () => {
    render(<PokemonCard pokemon={mockPokemon} onClick={mockOnClick} />)

    expect(screen.getByText("Bulbasaur")).toBeInTheDocument()
    expect(screen.getByText("#001")).toBeInTheDocument()
    expect(screen.getByAltText("Bulbasaur")).toBeInTheDocument()
  })

  it("calls onClick when card is clicked", () => {
    render(<PokemonCard pokemon={mockPokemon} onClick={mockOnClick} />)

    const card = screen.getByRole("button", { name: /bulbasaur/i })
    fireEvent.click(card)

    expect(mockOnClick).toHaveBeenCalledWith(mockPokemon)
  })

  it("handles image error gracefully", () => {
    render(<PokemonCard pokemon={mockPokemon} onClick={mockOnClick} />)

    const image = screen.getByAltText("Bulbasaur")
    fireEvent.error(image)

    expect(screen.getByText("❓")).toBeInTheDocument()
  })

  it("displays loading badge initially", () => {
    render(<PokemonCard pokemon={mockPokemon} onClick={mockOnClick} />)

    expect(screen.getByText("Loading...")).toBeInTheDocument()
  })

  it("formats Pokemon ID with leading zeros", () => {
    const pokemonWithHighId: PokemonListItem = {
      name: "pikachu",
      url: "https://pokeapi.co/api/v2/pokemon/25/",
    }

    render(<PokemonCard pokemon={pokemonWithHighId} onClick={mockOnClick} />)

    expect(screen.getByText("#025")).toBeInTheDocument()
  })
})
