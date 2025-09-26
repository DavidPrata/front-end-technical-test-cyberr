export interface Character {
  id: string;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  type: string;
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown';
  origin: {
    id: string;
    name: string;
    type: string;
    dimension: string;
    residents: Character[];
  };
  location: {
    id: string;
    name: string;
    type: string;
    dimension: string;
    residents: Character[];
  };
  image: string;
  episode: Episode[];
  created: string;
}

export interface Episode {
  id: string;
  name: string;
  air_date: string;
  episode: string;
  characters: Character[];
  created: string;
}

export interface CharactersResponse {
  characters: {
    info: {
      count: number;
      pages: number;
      next: number | null;
      prev: number | null;
    };
    results: Character[];
  };
}

export interface CharactersFilter {
  name?: string;
  status?: string;
  species?: string;
  type?: string;
  gender?: string;
}

export interface CharactersQueryVariables {
  page?: number;
  filter?: CharactersFilter;
}
