'use client';

import { Fragment } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { XMarkIcon, CalendarIcon, MapPinIcon, UserIcon } from '@heroicons/react/24/outline';
import { Character } from '@/types/rick-and-morty';

interface CharacterDetailDrawerProps {
  character: Character | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CharacterDetailDrawer({ character, isOpen, onClose }: CharacterDetailDrawerProps) {
  if (!character) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Alive':
        return 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300';
      case 'Dead':
        return 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500/75 dark:bg-black/70 transition-opacity" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <TransitionChild
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <DialogPanel className="pointer-events-auto relative w-screen max-w-md">
                  <TransitionChild
                    as={Fragment}
                    enter="ease-in-out duration-500"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-500"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <div className="absolute left-0 top-0 -ml-8 flex pr-2 pt-4 sm:-ml-10 sm:pr-4">
                      <button
                        type="button"
                        className="relative rounded-md text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
                        onClick={onClose}
                      >
                        <span className="absolute -inset-2.5" />
                        <span className="sr-only">Close panel</span>
                        <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                      </button>
                    </div>
                  </TransitionChild>
                  <div className="flex h-full flex-col overflow-y-scroll bg-white dark:bg-gray-900 py-6 shadow-xl">
                    <div className="px-4 sm:px-6">
                      <DialogTitle className="text-base font-semibold leading-6 text-gray-900 dark:text-gray-100">
                        Character Details
                      </DialogTitle>
                    </div>
                    <div className="relative mt-6 flex-1 px-4 sm:px-6">
                      <div className="space-y-6">
                        {/* Character Image */}
                        <div className="flex justify-center">
                          <img
                            className="h-32 w-32 rounded-full object-cover"
                            src={character.image}
                            alt={character.name}
                          />
                        </div>

                        {/* Character Name */}
                        <div className="text-center">
                          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{character.name}</h2>
                          <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full mt-2 ${getStatusColor(character.status)}`}>
                            {character.status}
                          </span>
                        </div>

                        {/* Character Info */}
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3">
                            <UserIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Species</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{character.species}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <UserIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Gender</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{character.gender}</p>
                            </div>
                          </div>

                          {character.type && (
                            <div className="flex items-center space-x-3">
                              <UserIcon className="h-5 w-5 text-gray-400" />
                              <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Type</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{character.type}</p>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center space-x-3">
                            <MapPinIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Origin</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{character.origin.name}</p>
                              {character.origin.dimension && (
                                <p className="text-xs text-gray-400">{character.origin.dimension}</p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <MapPinIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Location</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{character.location.name}</p>
                              {character.location.dimension && (
                                <p className="text-xs text-gray-400">{character.location.dimension}</p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <CalendarIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Created</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(character.created)}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <CalendarIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Episodes</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{character.episode.length} episodes</p>
                            </div>
                          </div>
                        </div>

                        {/* Episodes List */}
                        {character.episode.length > 0 && (
                          <div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">Episodes</h3>
                            <div className="space-y-2 max-h-40 overflow-y-auto">
                              {character.episode.slice(0, 10).map((episode) => (
                                <div key={episode.id} className="bg-gray-50 dark:bg-gray-800 p-3 rounded-md">
                                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{episode.name}</p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">{episode.episode}</p>
                                  <p className="text-xs text-gray-400">{formatDate(episode.air_date)}</p>
                                </div>
                              ))}
                              {character.episode.length > 10 && (
                                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                                  ... and {character.episode.length - 10} more episodes
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
