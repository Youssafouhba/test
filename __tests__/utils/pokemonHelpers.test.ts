import { pokemonHelpers } from "../../utils/pokemonHelpers"
import type { Pokemon } from "../../types/pokemon"

describe("pokemonHelpers", () => {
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
      {
        slot: 2,
        type: { name: "poison", url: "https://pokeapi.co/api/v2/type/4/" },
      },
    ],
    stats: [
      {
        base_stat: 45,
        effort: 0,
        stat: { name: "hp", url: "https://pokeapi.co/api/v2/stat/1/" },
      },
      {
        base_stat: 49,
        effort: 0,
        stat: { name: "attack", url: "https://pokeapi.co/api/v2/stat/2/" },
      },
      {
        base_stat: 65,
        effort: 1,
        stat: { name: "defense", url: "https://pokeapi.co/api/v2/stat/3/" },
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

  describe("getMainType", () => {
    it("should return the first type", () => {
      expect(pokemonHelpers.getMainType(mockPokemon)).toBe("grass")
    })

    it("should return unknown for Pokemon with no types", () => {
      const pokemonWithoutTypes = { ...mockPokemon, types: [] }
      expect(pokemonHelpers.getMainType(pokemonWithoutTypes)).toBe("unknown")
    })
  })

  describe("getAllTypes", () => {
    it("should return all type names", () => {
      expect(pokemonHelpers.getAllTypes(mockPokemon)).toEqual(["grass", "poison"])
    })
  })

  describe("getHighestStat", () => {
    it("should return the highest stat", () => {
      const result = pokemonHelpers.getHighestStat(mockPokemon)
      expect(result).toEqual({ name: "defense", value: 65 })
    })
  })

  describe("getTotalStats", () => {
    it("should calculate total stats correctly", () => {
      const total = pokemonHelpers.getTotalStats(mockPokemon)
      expect(total).toBe(159) // 45 + 49 + 65
    })
  })

  describe("getStatPercentage", () => {
    it("should calculate stat percentage correctly", () => {
      const stat = mockPokemon.stats[0] // HP: 45
      const percentage = pokemonHelpers.getStatPercentage(stat)
      expect(percentage).toBeCloseTo(17.65) // (45/255) * 100
    })

    it("should cap at 100%", () => {
      const highStat = { ...mockPokemon.stats[0], base_stat: 300 }
      const percentage = pokemonHelpers.getStatPercentage(highStat)
      expect(percentage).toBe(100)
    })
  })

  describe("formatHeight", () => {
    it("should format height correctly", () => {
      expect(pokemonHelpers.formatHeight(7)).toBe("0.7m")
      expect(pokemonHelpers.formatHeight(15)).toBe("1.5m")
    })
  })

  describe("formatWeight", () => {
    it("should format weight correctly", () => {
      expect(pokemonHelpers.formatWeight(69)).toBe("6.9kg")
      expect(pokemonHelpers.formatWeight(100)).toBe("10.0kg")
    })
  })

  describe("getBMI", () => {
    it("should calculate BMI correctly", () => {
      const bmi = pokemonHelpers.getBMI(mockPokemon)
      // height: 0.7m, weight: 6.9kg
      // BMI = 6.9 / (0.7 * 0.7) = 14.08
      expect(bmi).toBeCloseTo(14.08, 1)
    })
  })

  describe("isShinyAvailable", () => {
    it("should return true when shiny sprite exists", () => {
      expect(pokemonHelpers.isShinyAvailable(mockPokemon)).toBe(true)
    })

    it("should return false when shiny sprite is null", () => {
      const pokemonWithoutShiny = {
        ...mockPokemon,
        sprites: { ...mockPokemon.sprites, front_shiny: null },
      }
      expect(pokemonHelpers.isShinyAvailable(pokemonWithoutShiny)).toBe(false)
    })
  })

  describe("getImageUrl", () => {
    it("should prefer official artwork", () => {
      const url = pokemonHelpers.getImageUrl(mockPokemon, true)
      expect(url).toBe("https://example.com/bulbasaur-artwork.png")
    })

    it("should fallback to front_default", () => {
      const pokemonWithoutArtwork = {
        ...mockPokemon,
        sprites: {
          ...mockPokemon.sprites,
          other: { "official-artwork": { front_default: null } },
        },
      }
      const url = pokemonHelpers.getImageUrl(pokemonWithoutArtwork, true)
      expect(url).toBe("https://example.com/bulbasaur.png")
    })

    it("should use placeholder when no images available", () => {
      const pokemonWithoutImages = {
        ...mockPokemon,
        sprites: {
          front_default: null,
          front_shiny: null,
          other: { "official-artwork": { front_default: null } },
        },
      }
      const url = pokemonHelpers.getImageUrl(pokemonWithoutImages)
      expect(url).toBe("/diverse-pokemon-gathering.png")
    })
  })
})
