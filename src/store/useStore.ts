import { create } from 'zustand'

export type ReservationStatus = 'confirmed' | 'cancelled'

/** How the customer pays for the court booking */
export type PaymentMethod = 'card' | 'wallet' | 'stadium' | 'bank'

export interface Reservation {
  id: string
  courtId: string
  courtName: string
  date: string
  slots: string[]
  durationHours: number
  players: number
  price: number
  paymentMethod: PaymentMethod
  /** Booking holder — collected at checkout */
  clientFullName: string
  clientEmail: string
  clientPhone: string
  status: ReservationStatus
  createdAt: number
}

export interface JoinedMatch {
  id: string
  matchId: string
  court: string
  time: string
  host: string
  price: number
  joinedAt: number
}

interface AppState {
  reservations: Reservation[]
  joinedMatches: JoinedMatch[]
  currentUser: { name: string; level: string; avatar: string }
  addReservation: (booking: Omit<Reservation, 'id' | 'createdAt' | 'status'>) => void
  cancelReservation: (id: string) => void
  joinMatch: (match: Omit<JoinedMatch, 'id' | 'joinedAt'>) => void
  leaveMatch: (id: string) => void
}

export const useStore = create<AppState>((set) => ({
  reservations: [],
  joinedMatches: [],
  currentUser: { name: 'You', level: 'Intermediate', avatar: 'YO' },

  addReservation: (booking) =>
    set((s) => ({
      reservations: [
        {
          ...booking,
          id: `res-${Date.now()}`,
          status: 'confirmed',
          createdAt: Date.now(),
        },
        ...s.reservations,
      ],
    })),

  cancelReservation: (id) =>
    set((s) => ({
      reservations: s.reservations.map((r) =>
        r.id === id ? { ...r, status: 'cancelled' as const } : r,
      ),
    })),

  joinMatch: (match) =>
    set((s) => ({
      joinedMatches: [
        {
          ...match,
          id: `jm-${Date.now()}`,
          joinedAt: Date.now(),
        },
        ...s.joinedMatches,
      ],
    })),

  leaveMatch: (id) =>
    set((s) => ({
      joinedMatches: s.joinedMatches.filter((m) => m.id !== id),
    })),
}))
