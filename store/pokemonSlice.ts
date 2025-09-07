import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { PokemonState, PokemonListItem, Pokemon } from "../types/pokemon"

const initialState: PokemonState = {
  list: [],
  selectedPokemon: null,
  loading: false,
  loadingMore: false,
  error: null,
  hasMore: true,
  nextUrl: null,
}

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState,
  reducers: {
    // List actions
    fetchPokemonListRequest: (state) => {
      state.loading = true
      state.error = null
    },
    fetchPokemonListSuccess: (state, action: PayloadAction<{ results: PokemonListItem[]; next: string | null }>) => {
      state.loading = false
      state.list = action.payload.results
      state.nextUrl = action.payload.next
      state.hasMore = action.payload.next !== null
    },
    fetchPokemonListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.error = action.payload
    },

    // Load more actions
    loadMorePokemonRequest: (state) => {
      state.loadingMore = true
      state.error = null
    },
    loadMorePokemonSuccess: (state, action: PayloadAction<{ results: PokemonListItem[]; next: string | null }>) => {
      state.loadingMore = false
      state.list = [...state.list, ...action.payload.results]
      state.nextUrl = action.payload.next
      state.hasMore = action.payload.next !== null
    },
    loadMorePokemonFailure: (state, action: PayloadAction<string>) => {
      state.loadingMore = false
      state.error = action.payload
    },

    // Detail actions
    fetchPokemonDetailsRequest: (state) => {
      state.loading = true
      state.error = null
    },
    fetchPokemonDetailsSuccess: (state, action: PayloadAction<Pokemon>) => {
      state.loading = false
      state.selectedPokemon = action.payload
    },
    fetchPokemonDetailsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.error = action.payload
    },

    // UI actions
    clearSelectedPokemon: (state) => {
      state.selectedPokemon = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
})

export const {
  fetchPokemonListRequest,
  fetchPokemonListSuccess,
  fetchPokemonListFailure,
  loadMorePokemonRequest,
  loadMorePokemonSuccess,
  loadMorePokemonFailure,
  fetchPokemonDetailsRequest,
  fetchPokemonDetailsSuccess,
  fetchPokemonDetailsFailure,
  clearSelectedPokemon,
  clearError,
} = pokemonSlice.actions

export default pokemonSlice.reducer
