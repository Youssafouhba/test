import pokemonReducer, {
  fetchPokemonListRequest,
  fetchPokemonListSuccess,
  fetchPokemonListFailure,
  loadMorePokemonRequest,
  loadMorePokemonSuccess,
  fetchPokemonDetailsSuccess,
  clearSelectedPokemon,
} from "../../store/pokemonSlice"
import type { PokemonState } from "../../types/pokemon"

describe("pokemonSlice", () => {
  const initialState: PokemonState = {
    list: [],
    selectedPokemon: null,
    loading: false,
    loadingMore: false,
    error: null,
    hasMore: true,
    nextUrl: null,
  }

  const mockPokemonList = [
    { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
    { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
  ]

  const mockPokemon = {
    id: 1,
    name: "bulbasaur",
    height: 7,
    weight: 69,
    base_experience: 64,
    sprites: {
      front_default: "https://example.com/bulbasaur.png",
      front_shiny: null,
      other: { "official-artwork": { front_default: null } },
    },
    types: [
      {
        slot: 1,
        type: { name: "grass", url: "https://pokeapi.co/api/v2/type/12/" },
      },
    ],
    stats: [
      {
        base_stat: 45,
        effort: 0,
        stat: { name: "hp", url: "https://pokeapi.co/api/v2/stat/1/" },
      },
    ],
    abilities: [
      {
        ability: { name: "overgrow", url: "https://pokeapi.co/api/v2/ability/65/" },
        is_hidden: false,
        slot: 1,
      },
    ],
  }

  it("should return the initial state", () => {
    expect(pokemonReducer(undefined, { type: "unknown" })).toEqual(initialState)
  })

  describe("fetchPokemonList actions", () => {
    it("should handle fetchPokemonListRequest", () => {
      const actual = pokemonReducer(initialState, fetchPokemonListRequest())
      expect(actual.loading).toBe(true)
      expect(actual.error).toBe(null)
    })

    it("should handle fetchPokemonListSuccess", () => {
      const loadingState = { ...initialState, loading: true }
      const actual = pokemonReducer(
        loadingState,
        fetchPokemonListSuccess({
          results: mockPokemonList,
          next: "https://pokeapi.co/api/v2/pokemon?offset=20&limit=20",
        }),
      )

      expect(actual.loading).toBe(false)
      expect(actual.list).toEqual(mockPokemonList)
      expect(actual.nextUrl).toBe("https://pokeapi.co/api/v2/pokemon?offset=20&limit=20")
      expect(actual.hasMore).toBe(true)
    })

    it("should handle fetchPokemonListFailure", () => {
      const loadingState = { ...initialState, loading: true }
      const actual = pokemonReducer(loadingState, fetchPokemonListFailure("API Error"))

      expect(actual.loading).toBe(false)
      expect(actual.error).toBe("API Error")
    })
  })

  describe("loadMorePokemon actions", () => {
    it("should handle loadMorePokemonRequest", () => {
      const actual = pokemonReducer(initialState, loadMorePokemonRequest())
      expect(actual.loadingMore).toBe(true)
      expect(actual.error).toBe(null)
    })

    it("should handle loadMorePokemonSuccess", () => {
      const stateWithList = {
        ...initialState,
        list: mockPokemonList,
        loadingMore: true,
      }

      const newPokemon = [{ name: "venusaur", url: "https://pokeapi.co/api/v2/pokemon/3/" }]

      const actual = pokemonReducer(
        stateWithList,
        loadMorePokemonSuccess({
          results: newPokemon,
          next: null,
        }),
      )

      expect(actual.loadingMore).toBe(false)
      expect(actual.list).toEqual([...mockPokemonList, ...newPokemon])
      expect(actual.hasMore).toBe(false)
      expect(actual.nextUrl).toBe(null)
    })
  })

  describe("pokemonDetails actions", () => {
    it("should handle fetchPokemonDetailsSuccess", () => {
      const actual = pokemonReducer(initialState, fetchPokemonDetailsSuccess(mockPokemon))

      expect(actual.loading).toBe(false)
      expect(actual.selectedPokemon).toEqual(mockPokemon)
    })

    it("should handle clearSelectedPokemon", () => {
      const stateWithSelected = {
        ...initialState,
        selectedPokemon: mockPokemon,
      }

      const actual = pokemonReducer(stateWithSelected, clearSelectedPokemon())
      expect(actual.selectedPokemon).toBe(null)
    })
  })
})
