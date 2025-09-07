import type { Pokemon, PokemonStat } from "../types/pokemon"

export const pokemonHelpers = {
  getMainType(pokemon: Pokemon): string {
    return pokemon.types[0]?.type.name || "unknown"
  },

  getAllTypes(pokemon: Pokemon): string[] {
    return pokemon.types.map((type) => type.type.name)
  },

  getHighestStat(pokemon: Pokemon): { name: string; value: number } {
    const highest = pokemon.stats.reduce((max, stat) => (stat.base_stat > max.base_stat ? stat : max))
    return {
      name: highest.stat.name,
      value: highest.base_stat,
    }
  },

  getTotalStats(pokemon: Pokemon): number {
    return pokemon.stats.reduce((total, stat) => total + stat.base_stat, 0)
  },

  getStatPercentage(stat: PokemonStat): number {
    // Assuming max stat is around 255 for percentage calculation
    return Math.min((stat.base_stat / 255) * 100, 100)
  },

  formatHeight(height: number): string {
    // Height is in decimeters, convert to meters
    const meters = height / 10
    return `${meters.toFixed(1)}m`
  },

  formatWeight(weight: number): string {
    // Weight is in hectograms, convert to kilograms
    const kg = weight / 10
    return `${kg.toFixed(1)}kg`
  },

  getBMI(pokemon: Pokemon): number {
    const heightInMeters = pokemon.height / 10
    const weightInKg = pokemon.weight / 10
    return weightInKg / (heightInMeters * heightInMeters)
  },

  isShinyAvailable(pokemon: Pokemon): boolean {
    return pokemon.sprites.front_shiny !== null
  },

  getImageUrl(pokemon: Pokemon, preferOfficial = true): string {
    if (preferOfficial && pokemon.sprites.other?.["official-artwork"]?.front_default) {
      return pokemon.sprites.other["official-artwork"].front_default
    }
    return pokemon.sprites.front_default || "/diverse-pokemon-gathering.png"
  },

  sortPokemonByName(pokemonList: Pokemon[]): Pokemon[] {
    return [...pokemonList].sort((a, b) => a.name.localeCompare(b.name))
  },

  sortPokemonById(pokemonList: Pokemon[]): Pokemon[] {
    return [...pokemonList].sort((a, b) => a.id - b.id)
  },

  filterByType(pokemonList: Pokemon[], type: string): Pokemon[] {
    return pokemonList.filter((pokemon) => pokemon.types.some((t) => t.type.name.toLowerCase() === type.toLowerCase()))
  },

  getEvolutionStage(pokemon: Pokemon): "basic" | "stage1" | "stage2" | "unknown" {
    // This is a simplified heuristic based on base experience
    // In a real app, you'd use the evolution chain API
    if (pokemon.base_experience < 60) return "basic"
    if (pokemon.base_experience < 150) return "stage1"
    if (pokemon.base_experience >= 150) return "stage2"
    return "unknown"
  },
}
