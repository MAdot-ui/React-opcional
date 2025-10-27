
import { Character, ApiResponse } from './api.model';

const BASE_URL = 'https://rickandmortyapi.com/api';

export const getCharacters = async (page = 1): Promise<ApiResponse<Character>> => {
  const response = await fetch(`${BASE_URL}/character?page=${page}`);
  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }
  return response.json();
};

export const searchCharacters = async (searchText: string): Promise<ApiResponse<Character>> => {
  const response = await fetch(`${BASE_URL}/character?name=${encodeURIComponent(searchText)}`);
  if (!response.ok) {
    throw new Error('Failed to search characters');
  }
  return response.json();
};

export const getCharacterById = async (id: number): Promise<Character> => {
  const response = await fetch(`${BASE_URL}/character/${id}`);
  if (!response.ok) {
    throw new Error('Character not found');
  }
  return response.json();
};


