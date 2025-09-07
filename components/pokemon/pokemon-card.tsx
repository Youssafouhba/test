"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "../ui/card"
import { Badge } from "../ui/badge"
import type { PokemonListItem } from "../../types/pokemon"
import { pokemonApi } from "../../services/pokemonApi"

interface PokemonCardProps {
  pokemon: PokemonListItem
  onClick: (pokemon: PokemonListItem) => void
}

export function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const pokemonId = pokemonApi.extractPokemonIdFromUrl(pokemon.url)
  const imageUrl = pokemonApi.getPokemonImageUrl(pokemonId)

  const handleClick = () => {
    onClick(pokemon)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onClick(pokemon)
    }
  }

  const handleImageError = () => {
    setImageError(true)
  }

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  return (
    <Card
      className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 bg-card border-border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background overflow-hidden"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${pokemonApi.formatPokemonName(pokemon.name)}`}
      data-testid={`pokemon-card-${pokemon.name}`}
    >
      <CardContent className="p-4">
        <div className="relative aspect-square mb-4 bg-gradient-to-br from-secondary via-card to-muted rounded-xl overflow-hidden shadow-inner">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted animate-pulse" />
          )}

          {!imageError ? (
            <Image
              src={imageUrl || "/placeholder.svg"}
              alt={pokemonApi.formatPokemonName(pokemon.name)}
              fill
              className={`object-contain p-3 transition-all duration-500 group-hover:scale-110 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onError={handleImageError}
              onLoad={handleImageLoad}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted/50">
              <div className="text-4xl opacity-50">❓</div>
            </div>
          )}

          <div className="absolute top-3 right-3">
            <Badge
              variant="secondary"
              className="text-xs font-mono bg-background/80 backdrop-blur-sm border border-border/50 shadow-sm"
            >
              #{pokemonId.toString().padStart(3, "0")}
            </Badge>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="space-y-3">
          <h3 className="font-sans font-semibold text-lg text-card-foreground text-center group-hover:text-primary transition-colors duration-200">
            {pokemonApi.formatPokemonName(pokemon.name)}
          </h3>

          <div className="flex justify-center gap-1">
            <Badge variant="outline" className="text-xs bg-muted/50 border-muted animate-pulse">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
