"use client"

import { useState } from "react"
import { PokemonGrid } from "../components/pokemon/pokemon-grid"
import { SearchBar } from "../components/pokemon/search-bar"
import { PokemonDetailModal } from "../components/pokemon/pokemon-detail-modal"
import type { PokemonListItem } from "../types/pokemon"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handlePokemonSelect = (pokemon: PokemonListItem) => {
    console.log("[v0] Pokemon selected:", pokemon.name)
    setIsModalOpen(true)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    console.log("[v0] Search query:", query)
    // Search functionality will be enhanced in future iterations
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="bg-gradient-to-b from-card to-card/50 border-b border-border/50 sticky top-0 z-10 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-6 animate-in fade-in-0 slide-in-from-top-4 duration-700">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl font-sans font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-in slide-in-from-top-2 duration-1000">
                Pokemon Explorer
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full animate-in slide-in-from-left-4 duration-1000 delay-300" />
            </div>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed animate-in fade-in-0 duration-1000 delay-500">
              Discover and explore the world of Pokemon with infinite scroll and detailed information. Click on any
              Pokemon to learn more about their stats, abilities, and characteristics.
            </p>
            <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-700">
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <PokemonGrid onPokemonSelect={handlePokemonSelect} />
      </div>

      <PokemonDetailModal isOpen={isModalOpen} onClose={handleModalClose} />
    </main>
  )
}
