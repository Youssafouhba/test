"use client"

import { render, screen } from "@testing-library/react"
import { Provider } from "react-redux"
import { configureStore } from "@reduxjs/toolkit"
import { PokemonGrid } from "../../components/pokemon/pokemon-grid"
import pokemonReducer from "../../store/pokemonSlice"
import type { PokemonState } from "../../types/pokemon"
import jest from "jest" // Import jest to fix the undeclared variable error

// Mock the useInfiniteScroll hook
jest.mock("../../hooks/useInfiniteScroll", () => ({
  useInfiniteScroll: () => ({
    loadingRef: { current: null },
  }),
}))

// Mock PokemonCard component
jest.mock("../../components/pokemon/pokemon-card", () => ({
  PokemonCard: ({ pokemon, onClick }: any) => (
    <div data-testid={`pokemon-card-${pokemon.name}`} onClick={() => onClick(pokemon)}>
      {pokemon.name}
    </div>
  ),
}))

const createMockStore = (initialState: Partial<PokemonState> = {}) => {
  return configureStore({
    reducer: {
      pokemon: pokemonReducer,
    },
    preloadedState: {
      pokemon: {
        list: [],
        selectedPokemon: null,
        loading: false,
        loadingMore: false,
        error: null,
        hasMore: true,
        nextUrl: null,
        ...initialState,
      },
    },
  })
}

describe("PokemonGrid", () => {
  const mockOnPokemonSelect = jest.fn()

  beforeEach(() => {
    mockOnPokemonSelect.mockClear()
  })

  it("renders loading spinner when loading initial data", () => {
    const store = createMockStore({ loading: true })

    render(
      <Provider store={store}>
        <PokemonGrid onPokemonSelect={mockOnPokemonSelect} />
      </Provider>,
    )

    expect(screen.getByRole("status")).toBeInTheDocument()
  })

  it("renders error message when there is an error", () => {
    const store = createMockStore({ error: "Failed to load Pokemon", list: [] })

    render(
      <Provider store={store}>
        <PokemonGrid onPokemonSelect={mockOnPokemonSelect} />
      </Provider>,
    )

    expect(screen.getByText("Error loading Pokemon")).toBeInTheDocument()
    expect(screen.getByText("Failed to load Pokemon")).toBeInTheDocument()
    expect(screen.getByText("Try Again")).toBeInTheDocument()
  })

  it("renders Pokemon cards when data is loaded", () => {
    const mockPokemonList = [
      { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
      { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
    ]

    const store = createMockStore({ list: mockPokemonList, loading: false })

    render(
      <Provider store={store}>
        <PokemonGrid onPokemonSelect={mockOnPokemonSelect} />
      </Provider>,
    )

    expect(screen.getByTestId("pokemon-card-bulbasaur")).toBeInTheDocument()
    expect(screen.getByTestId("pokemon-card-ivysaur")).toBeInTheDocument()
  })

  it("shows end of list message when no more Pokemon to load", () => {
    const mockPokemonList = [{ name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" }]

    const store = createMockStore({
      list: mockPokemonList,
      hasMore: false,
      loading: false,
    })

    render(
      <Provider store={store}>
        <PokemonGrid onPokemonSelect={mockOnPokemonSelect} />
      </Provider>,
    )

    expect(screen.getByText(/You've seen all 1 Pokemon!/)).toBeInTheDocument()
  })
})
