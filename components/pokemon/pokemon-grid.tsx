"use client"

import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../hooks/redux"
import { PokemonCard } from "./pokemon-card"
import { PokemonCardSkeleton } from "./pokemon-card-skeleton"
import { LoadingSpinner } from "../ui/loading-spinner"
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll"
import { fetchPokemonListRequest, loadMorePokemonRequest, fetchPokemonDetailsRequest } from "../../store/pokemonSlice"
import type { PokemonListItem } from "../../types/pokemon"

interface PokemonGridProps {
  onPokemonSelect: (pokemon: PokemonListItem) => void
}

export function PokemonGrid({ onPokemonSelect }: PokemonGridProps) {
  const dispatch = useAppDispatch()
  const { list, loading, loadingMore, hasMore, nextUrl, error } = useAppSelector((state) => state.pokemon)

  const handleLoadMore = () => {
    if (nextUrl && hasMore && !loadingMore) {
      dispatch(loadMorePokemonRequest(nextUrl))
    }
  }

  const { loadingRef } = useInfiniteScroll({
    hasMore,
    loading: loadingMore,
    onLoadMore: handleLoadMore,
  })

  useEffect(() => {
    if (list.length === 0 && !loading) {
      dispatch(fetchPokemonListRequest())
    }
  }, [dispatch, list.length, loading])

  const handlePokemonClick = (pokemon: PokemonListItem) => {
    dispatch(fetchPokemonDetailsRequest(pokemon.name))
    onPokemonSelect(pokemon)
  }

  if (loading && list.length === 0) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 20 }).map((_, index) => (
            <PokemonCardSkeleton key={index} />
          ))}
        </div>
      </div>
    )
  }

  if (error && list.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="text-6xl">😵</div>
          <div className="text-destructive text-xl font-semibold">Oops! Something went wrong</div>
          <p className="text-muted-foreground text-center">{error}</p>
          <button
            onClick={() => dispatch(fetchPokemonListRequest())}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Pokemon Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        {list.map((pokemon, index) => (
          <div
            key={pokemon.name}
            className="animate-in fade-in-0 slide-in-from-bottom-4"
            style={{
              animationDelay: `${(index % 20) * 50}ms`,
              animationFillMode: "both",
            }}
          >
            <PokemonCard pokemon={pokemon} onClick={handlePokemonClick} />
          </div>
        ))}
      </div>

      {/* Loading More Indicator */}
      {hasMore && (
        <div ref={loadingRef} className="flex justify-center py-8">
          {loadingMore && (
            <div className="flex items-center space-x-2 text-muted-foreground">
              <LoadingSpinner />
              <span className="text-sm font-medium">Loading more Pokemon...</span>
            </div>
          )}
        </div>
      )}

      {/* End of List Message */}
      {!hasMore && list.length > 0 && (
        <div className="text-center py-12">
          <div className="space-y-4">
            <div className="text-4xl">🎉</div>
            <p className="text-lg font-medium text-foreground">Amazing!</p>
            <p className="text-muted-foreground">You've explored all {list.length} Pokemon in the Pokedex!</p>
          </div>
        </div>
      )}
    </div>
  )
}
