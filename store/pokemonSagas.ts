import { call, put, takeEvery, takeLatest } from "redux-saga/effects"
import type { PayloadAction } from "@reduxjs/toolkit"
import { pokemonApi } from "../services/pokemonApi"
import {
  fetchPokemonListRequest,
  fetchPokemonListSuccess,
  fetchPokemonListFailure,
  loadMorePokemonRequest,
  loadMorePokemonSuccess,
  loadMorePokemonFailure,
  fetchPokemonDetailsRequest,
  fetchPokemonDetailsSuccess,
  fetchPokemonDetailsFailure,
} from "./pokemonSlice"
import type { PokemonListResponse, Pokemon } from "../types/pokemon"

function* fetchPokemonListSaga(): Generator<any, void, PokemonListResponse> {
  try {
    const response = yield call(pokemonApi.fetchPokemonList)
    yield put(
      fetchPokemonListSuccess({
        results: response.results,
        next: response.next,
      }),
    )
  } catch (error) {
    yield put(fetchPokemonListFailure(error instanceof Error ? error.message : "Failed to fetch Pokemon list"))
  }
}

function* loadMorePokemonSaga(action: PayloadAction<string>): Generator<any, void, PokemonListResponse> {
  try {
    const response = yield call(pokemonApi.fetchPokemonList, action.payload)
    yield put(
      loadMorePokemonSuccess({
        results: response.results,
        next: response.next,
      }),
    )
  } catch (error) {
    yield put(loadMorePokemonFailure(error instanceof Error ? error.message : "Failed to load more Pokemon"))
  }
}

function* fetchPokemonDetailsSaga(action: PayloadAction<string>): Generator<any, void, Pokemon> {
  try {
    const pokemon = yield call(pokemonApi.fetchPokemonDetails, action.payload)
    yield put(fetchPokemonDetailsSuccess(pokemon))
  } catch (error) {
    yield put(fetchPokemonDetailsFailure(error instanceof Error ? error.message : "Failed to fetch Pokemon details"))
  }
}

export function* pokemonSagas() {
  yield takeLatest(fetchPokemonListRequest.type, fetchPokemonListSaga)
  yield takeEvery(loadMorePokemonRequest.type, loadMorePokemonSaga)
  yield takeLatest(fetchPokemonDetailsRequest.type, fetchPokemonDetailsSaga)
}
