import { pokemonApi, PokemonApiError } from "../../services/pokemonApi"
import type { PokemonListResponse, Pokemon } from "../../types/pokemon"
import type { jest } from "@jest/globals"

// Mock fetch globally
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>

describe("pokemonApi", () => {
  beforeEach(() => {
    mockFetch.mockClear()
    pokemonApi.clearCache()
  })

  describe("fetchPokemonList", () => {
    const mockListResponse: PokemonListResponse = {
      count: 1302,
      next: "https://pokeapi.co/api/v2/pokemon?offset=20&limit=20",
      previous: null,
      results: [
        { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
        { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
      ],
    }

    it("should fetch Pokemon list successfully", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockListResponse,
      } as Response)

      const result = await pokemonApi.fetchPokemonList()

      expect(mockFetch).toHaveBeenCalledWith(
        "https://pokeapi.co/api/v2/pokemon?limit=20&offset=0",
        expect.objectContaining({
          headers: { "Content-Type": "application/json" },
        }),
      )
      expect(result).toEqual(mockListResponse)
    })

    it("should handle API errors", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: "Not Found",
      } as Response)

      await expect(pokemonApi.fetchPokemonList()).rejects.toThrow(PokemonApiError)
      await expect(pokemonApi.fetchPokemonList()).rejects.toThrow("Failed to fetch Pokemon list: Not Found")
    })

    it("should handle network errors", async () => {
      mockFetch.mockRejectedValueOnce(new Error("Network error"))

      await expect(pokemonApi.fetchPokemonList()).rejects.toThrow(PokemonApiError)
      await expect(pokemonApi.fetchPokemonList()).rejects.toThrow("Network error")
    })
  })

  describe("fetchPokemonDetails", () => {
    const mockPokemon: Pokemon = {
      id: 1,
      name: "bulbasaur",
      height: 7,
      weight: 69,
      base_experience: 64,
      sprites: {
        front_default: "https://example.com/bulbasaur.png",
        front_shiny: "https://example.com/bulbasaur-shiny.png",
        other: {
          "official-artwork": {
            front_default: "https://example.com/bulbasaur-artwork.png",
          },
        },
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

    it("should fetch Pokemon details successfully", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockPokemon,
      } as Response)

      const result = await pokemonApi.fetchPokemonDetails("bulbasaur")

      expect(mockFetch).toHaveBeenCalledWith(
        "https://pokeapi.co/api/v2/pokemon/bulbasaur",
        expect.objectContaining({
          headers: { "Content-Type": "application/json" },
        }),
      )
      expect(result).toEqual(mockPokemon)
    })

    it("should cache Pokemon details", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockPokemon,
      } as Response)

      // First call
      await pokemonApi.fetchPokemonDetails("bulbasaur")
      // Second call should use cache
      const result = await pokemonApi.fetchPokemonDetails("bulbasaur")

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(result).toEqual(mockPokemon)
    })
  })

  describe("utility functions", () => {
    it("should extract Pokemon ID from URL", () => {
      const url = "https://pokeapi.co/api/v2/pokemon/25/"
      const id = pokemonApi.extractPokemonIdFromUrl(url)
      expect(id).toBe(25)
    })

    it("should return 0 for invalid URL", () => {
      const url = "invalid-url"
      const id = pokemonApi.extractPokemonIdFromUrl(url)
      expect(id).toBe(0)
    })

    it("should generate Pokemon image URL", () => {
      const imageUrl = pokemonApi.getPokemonImageUrl(25)
      expect(imageUrl).toBe(
        "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
      )
    })

    it("should format Pokemon name", () => {
      expect(pokemonApi.formatPokemonName("bulbasaur")).toBe("Bulbasaur")
      expect(pokemonApi.formatPokemonName("mr-mime")).toBe("Mr-mime")
    })

    it("should get type color", () => {
      expect(pokemonApi.getTypeColor("fire")).toBe("#F08030")
      expect(pokemonApi.getTypeColor("water")).toBe("#6890F0")
      expect(pokemonApi.getTypeColor("unknown")).toBe("#68A090")
    })
  })
})
