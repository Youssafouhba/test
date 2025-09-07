"use client"

import { useEffect } from "react"
import Image from "next/image"
import { X, Ruler, Weight, Zap, Shield, Heart, Swords, Star } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"
import { Badge } from "../ui/badge"
import { Progress } from "../ui/progress"
import { Button } from "../ui/button"
import { useAppSelector, useAppDispatch } from "../../hooks/redux"
import { clearSelectedPokemon } from "../../store/pokemonSlice"
import { pokemonApi } from "../../services/pokemonApi"
import { pokemonHelpers } from "../../utils/pokemonHelpers"
import { LoadingSpinner } from "../ui/loading-spinner"

interface PokemonDetailModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PokemonDetailModal({ isOpen, onClose }: PokemonDetailModalProps) {
  const dispatch = useAppDispatch()
  const { selectedPokemon, loading } = useAppSelector((state) => state.pokemon)

  const handleClose = () => {
    dispatch(clearSelectedPokemon())
    onClose()
  }

  useEffect(() => {
    if (!isOpen) {
      dispatch(clearSelectedPokemon())
    }
  }, [isOpen, dispatch])

  const getStatIcon = (statName: string) => {
    switch (statName) {
      case "hp":
        return <Heart className="w-4 h-4 text-red-500" />
      case "attack":
        return <Swords className="w-4 h-4 text-orange-500" />
      case "defense":
        return <Shield className="w-4 h-4 text-blue-500" />
      case "speed":
        return <Zap className="w-4 h-4 text-yellow-500" />
      case "special-attack":
        return <Star className="w-4 h-4 text-purple-500" />
      case "special-defense":
        return <Shield className="w-4 h-4 text-green-500" />
      default:
        return <div className="w-4 h-4 rounded-full bg-muted" />
    }
  }

  const getTypeClassName = (type: string) => {
    return `type-${type.toLowerCase()}`
  }

  const getStatColor = (statName: string) => {
    switch (statName) {
      case "hp":
        return "bg-red-500"
      case "attack":
        return "bg-orange-500"
      case "defense":
        return "bg-blue-500"
      case "speed":
        return "bg-yellow-500"
      case "special-attack":
        return "bg-purple-500"
      case "special-defense":
        return "bg-green-500"
      default:
        return "bg-primary"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-card border-border shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="text-2xl font-sans font-bold text-card-foreground">
              {selectedPokemon ? pokemonApi.formatPokemonName(selectedPokemon.name) : "Pokemon Details"}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="h-8 w-8 p-0 hover:bg-muted rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        {loading && (
          <div className="flex flex-col justify-center items-center py-16 space-y-4">
            <LoadingSpinner size="lg" />
            <p className="text-muted-foreground animate-pulse">Loading Pokemon details...</p>
          </div>
        )}

        {selectedPokemon && !loading && (
          <div className="space-y-8 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            {/* Pokemon Image and Basic Info */}
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-shrink-0">
                <div className="relative w-64 h-64 mx-auto lg:mx-0 bg-gradient-to-br from-primary/10 via-secondary to-accent/10 rounded-2xl overflow-hidden shadow-lg border border-border/50">
                  <Image
                    src={pokemonHelpers.getImageUrl(selectedPokemon) || "/placeholder.svg"}
                    alt={pokemonApi.formatPokemonName(selectedPokemon.name)}
                    fill
                    className="object-contain p-6 drop-shadow-lg"
                    sizes="256px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                </div>
              </div>

              {/* Basic Info */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-xl font-mono px-4 py-2 bg-primary/10 border-primary/20">
                    #{selectedPokemon.id.toString().padStart(3, "0")}
                  </Badge>
                  <div className="text-sm text-muted-foreground">
                    {pokemonHelpers.getEvolutionStage(selectedPokemon)} stage
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-card-foreground text-lg">Type</h3>
                  <div className="flex gap-3">
                    {selectedPokemon.types.map((type, index) => (
                      <Badge
                        key={type.type.name}
                        className={`${getTypeClassName(type.type.name)} text-white font-medium px-4 py-2 text-sm shadow-md animate-in slide-in-from-left-2`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {pokemonApi.formatPokemonType(type.type.name)}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-secondary to-secondary/50 rounded-xl border border-border/50">
                    <div className="p-2 bg-background rounded-lg">
                      <Ruler className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Height</p>
                      <p className="font-bold text-card-foreground text-lg">
                        {pokemonHelpers.formatHeight(selectedPokemon.height)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-secondary to-secondary/50 rounded-xl border border-border/50">
                    <div className="p-2 bg-background rounded-lg">
                      <Weight className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Weight</p>
                      <p className="font-bold text-card-foreground text-lg">
                        {pokemonHelpers.formatWeight(selectedPokemon.weight)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Base Experience */}
                <div className="p-4 bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl border border-border/50">
                  <p className="text-sm text-muted-foreground font-medium">Base Experience</p>
                  <p className="font-bold text-card-foreground text-xl">{selectedPokemon.base_experience}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-card-foreground flex items-center gap-2">
                <div className="w-1 h-8 bg-primary rounded-full" />
                Base Stats
              </h3>
              <div className="space-y-4">
                {selectedPokemon.stats.map((stat, index) => (
                  <div
                    key={stat.stat.name}
                    className="space-y-3 animate-in slide-in-from-left-2"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getStatIcon(stat.stat.name)}
                        <span className="font-semibold text-card-foreground min-w-[120px]">
                          {pokemonApi.formatPokemonStat(stat.stat.name)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm text-muted-foreground min-w-[40px] text-right">
                          {stat.base_stat}
                        </span>
                        <div className="w-2 h-2 rounded-full bg-current opacity-50" />
                      </div>
                    </div>
                    <div className="relative">
                      <Progress value={pokemonHelpers.getStatPercentage(stat)} className="h-3 bg-muted/50" />
                      <div
                        className={`absolute top-0 left-0 h-3 rounded-full transition-all duration-1000 ${getStatColor(stat.stat.name)}`}
                        style={{
                          width: `${pokemonHelpers.getStatPercentage(stat)}%`,
                          animationDelay: `${index * 200}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-card-foreground text-lg">Total Base Stats</span>
                  <span className="font-mono text-2xl font-bold text-primary">
                    {pokemonHelpers.getTotalStats(selectedPokemon)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-card-foreground flex items-center gap-2">
                <div className="w-1 h-8 bg-accent rounded-full" />
                Abilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedPokemon.abilities.map((ability, index) => (
                  <div
                    key={ability.ability.name}
                    className={`p-4 rounded-xl border transition-all duration-200 hover:shadow-md animate-in slide-in-from-bottom-2 ${
                      ability.is_hidden
                        ? "bg-gradient-to-r from-accent/20 to-accent/10 border-accent/30 hover:border-accent/50"
                        : "bg-gradient-to-r from-secondary to-secondary/50 border-border/50 hover:border-border"
                    }`}
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-card-foreground">
                        {pokemonApi.formatPokemonName(ability.ability.name)}
                      </span>
                      {ability.is_hidden && (
                        <Badge variant="outline" className="text-xs bg-accent/20 border-accent text-accent-foreground">
                          Hidden
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
