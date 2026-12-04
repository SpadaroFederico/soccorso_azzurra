import { useReducedMotion } from 'motion/react';

/**
 * True quando ha senso animare: l'utente non ha chiesto "reduced motion".
 * Va usato per effetti lato client (parallax, menu): il primo render resta identico a quello del server.
 */
export function useAnimationsEnabled(): boolean {
  const reduced = useReducedMotion();
  return !reduced;
}
