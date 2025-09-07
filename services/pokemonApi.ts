import type { PokemonListResponse, Pokemon } from "../types/pokemon"

const BASE_URL = "https://pokeapi.co/api/v2"

// Simple in-memory cache for Pokemon details
const pokemonCache = new Map<string, { data: Pokemon; timestamp: number }>()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

interface ApiError {
  message: string
  status?: number
}

class PokemonApiError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = "PokemonApiError"
    this.status = status
  }
}

export const pokemonApi = {
  async fetchPokemonList(url?: string): Promise<PokemonListResponse> {
    const apiUrl = url || `${BASE_URL}/pokemon?limit=20&offset=0`

    try {
      const response = await fetch(apiUrl, {
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new PokemonApiError(`Failed to fetch Pokemon list: ${response.statusText}`, response.status)
      }

      const data = await response.json()
      return data
    } catch (error) {
      if (error instanceof PokemonApiError) {
        throw error
      }
      throw new PokemonApiError(error instanceof Error ? error.message : "Network error occurred")
    }
  },

  async fetchPokemonDetails(nameOrId: string | number): Promise<Pokemon> {
    const cacheKey = nameOrId.toString().toLowerCase()

    // Check cache first
    const cached = pokemonCache.get(cacheKey)
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data
    }

    try {
      const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new PokemonApiError(`Failed to fetch Pokemon details: ${response.statusText}`, response.status)
      }

      const data = await response.json()

      // Cache the result
      pokemonCache.set(cacheKey, {
        data,
        timestamp: Date.now(),
      })

      return data
    } catch (error) {
      if (error instanceof PokemonApiError) {
        throw error
      }
      throw new PokemonApiError(error instanceof Error ? error.message : "Network error occurred")
    }
  },

  // Utility functions for Pokemon data processing
  extractPokemonIdFromUrl(url: string): number {
    const matches = url.match(/\/pokemon\/(\d+)\//)
    return matches ? Number.parseInt(matches[1], 10) : 0
  },

  getPokemonImageUrl(id: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
  },

  formatPokemonName(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1)
  },

  formatPokemonType(type: string): string {
    return type.charAt(0).toUpperCase() + type.slice(1)
  },

  formatPokemonStat(statName: string): string {
    const statMap: Record<string, string> = {
      hp: "HP",
      attack: "Attack",
      defense: "Defense",
      "special-attack": "Sp. Attack",
      "special-defense": "Sp. Defense",
      speed: "Speed",
    }
    return statMap[statName] || statName
  },

  getTypeColor(type: string): string {
    const typeColors: Record<string, string> = {
      normal: "#A8A878",
      fire: "#F08030",
      water: "#6890F0",
      electric: "#F8D030",
      grass: "#78C850",
      ice: "#98D8D8",
      fighting: "#C03028",
      poison: "#A040A0",
      ground: "#E0C068",
      flying: "#A890F0",
      psychic: "#F85888",
      bug: "#A8B820",
      rock: "#B8A038",
      ghost: "#705898",
      dragon: "#7038F8",
      dark: "#705848",
      steel: "#B8B8D0",
      fairy: "#EE99AC",
    }
    return typeColors[type.toLowerCase()] || "#68A090"
  },

  // Batch fetching for better performance
  async fetchMultiplePokemonDetails(namesOrIds: (string | number)[]): Promise<Pokemon[]> {
    const promises = namesOrIds.map((nameOrId) => this.fetchPokemonDetails(nameOrId))

    try {
      const results = await Promise.allSettled(promises)
      return results
        .filter((result): result is PromiseFulfilledResult<Pokemon> => result.status === "fulfilled")
        .map((result) => result.value)
    } catch (error) {
      throw new PokemonApiError("Failed to fetch multiple Pokemon details")
    }
  },

  // Search functionality
  async searchPokemon(query: string, limit = 10): Promise<PokemonListResponse> {
    try {
      // For simplicity, we'll fetch a larger list and filter client-side
      // In a real app, you'd want a proper search API
      const response = await this.fetchPokemonList(`${BASE_URL}/pokemon?limit=1000&offset=0`)

      const filteredResults = response.results
        .filter((pokemon) => pokemon.name.toLowerCase().includes(query.toLowerCase()))
        .slice(0, limit)

      return {
        count: filteredResults.length,
        next: null,
        previous: null,
        results: filteredResults,
      }
    } catch (error) {
      throw new PokemonApiError("Failed to search Pokemon")
    }
  },

  // Cache management
  clearCache(): void {
    pokemonCache.clear()
  },

  getCacheSize(): number {
    return pokemonCache.size
  },
}

export { PokemonApiError }
