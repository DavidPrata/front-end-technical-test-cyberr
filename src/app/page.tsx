'use client';

import { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_CHARACTERS } from '@/graphql/queries';
import { SearchBar } from '@/components/SearchBar';
import { CharacterTable } from '@/components/CharacterTable';
import { CharacterDetailDrawer } from '@/components/CharacterDetailDrawer';
import { useDebounce } from '@/hooks/useDebounce';
import { Character, CharactersResponse } from '@/types/rick-and-morty';

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, loading, error } = useQuery<CharactersResponse>(GET_CHARACTERS, {
    variables: {
      page: currentPage,
      filter: debouncedSearchQuery ? { name: debouncedSearchQuery } : undefined,
    },
    errorPolicy: 'all',
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCharacterClick = (character: Character) => {
    setSelectedCharacter(character);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedCharacter(null);
  };

  const characters = data?.characters?.results || [];
  const totalPages = data?.characters?.info?.pages || 0;

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Rick and Morty Characters
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Explore the multiverse of characters from Rick and Morty
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Error loading characters
                </h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error.message}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Character Table */}
        <CharacterTable
          characters={characters}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onCharacterClick={handleCharacterClick}
          loading={loading}
        />

        {/* Character Detail Drawer */}
        <CharacterDetailDrawer
          character={selectedCharacter}
          isOpen={isDrawerOpen}
          onClose={handleCloseDrawer}
        />
      </div>
    </div>
  );
}