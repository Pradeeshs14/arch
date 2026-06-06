import React, { createContext, useReducer } from 'react';

export const BookingContext = createContext();

const initialState = {
  bookings: [
    { id: 1, space: 'Hot Desk Premium Alpha', date: '2026-06-15', hours: 6 },
    { id: 2, space: 'Executive Boardroom Suite', date: '2026-06-20', hours: 3 }
  ]
};

function bookingReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOKING':
      return { ...state, bookings: [action.payload, ...state.bookings] };
    case 'DELETE_BOOKING':
      return { ...state, bookings: state.bookings.filter(b => b.id !== action.payload) };
    default:
      return state;
  }
}

export const BookingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  return (
    <BookingContext.Provider value={{ state, dispatch }}>
      {children}
    </BookingContext.Provider>
  );
};