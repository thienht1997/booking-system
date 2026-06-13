import { createContext, useContext, useReducer, useCallback } from 'react';
import * as api from '../api/bookingApi';

const BookingContext = createContext(null);

const initialState = {
  user: null,
  token: localStorage.getItem('auth_token'),
  rooms: [],
  selectedRoomId: null,
  bookings: [],
  loading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
      };
    case 'LOGOUT':
      return { ...initialState, token: null };
    case 'SET_ROOMS':
      return { ...state, rooms: action.payload, loading: false };
    case 'SELECT_ROOM':
      return { ...state, selectedRoomId: action.payload, bookings: [] };
    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload, loading: false };
    case 'ADD_BOOKING':
      return {
        ...state,
        bookings: [...state.bookings, action.payload].sort(
          (a, b) => new Date(a.start_time) - new Date(b.start_time)
        ),
        loading: false,
      };
    case 'REMOVE_BOOKING':
      return {
        ...state,
        bookings: state.bookings.filter((b) => b.id !== action.payload),
        loading: false,
      };
    default:
      return state;
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleLogin = useCallback(async (email, password) => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const { data } = await api.login(email, password);
      localStorage.setItem('auth_token', data.token);
      dispatch({ type: 'LOGIN_SUCCESS', payload: data });
    } catch (err) {
      const message =
        err.response?.data?.message || 'Login failed. Please try again.';
      dispatch({ type: 'SET_ERROR', payload: message });
      throw err;
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // ignore logout errors
    }
    localStorage.removeItem('auth_token');
    dispatch({ type: 'LOGOUT' });
  }, []);

  const fetchRooms = useCallback(async () => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const { data } = await api.getRooms();
      dispatch({ type: 'SET_ROOMS', payload: data.data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load rooms.' });
    }
  }, []);

  const selectRoom = useCallback(
    async (roomId) => {
      dispatch({ type: 'SELECT_ROOM', payload: roomId });
      dispatch({ type: 'SET_LOADING' });
      try {
        const { data } = await api.getRoomBookings(roomId);
        dispatch({ type: 'SET_BOOKINGS', payload: data.data });
      } catch (err) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load bookings.' });
      }
    },
    []
  );

  const addBooking = useCallback(async (bookingData) => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const { data } = await api.createBooking(bookingData);
      dispatch({ type: 'ADD_BOOKING', payload: data.data });
      return data.data;
    } catch (err) {
      const errors = err.response?.data?.errors;
      const message = errors
        ? Object.values(errors).flat().join(' ')
        : err.response?.data?.message || 'Failed to create booking.';
      dispatch({ type: 'SET_ERROR', payload: message });
      throw err;
    }
  }, []);

  const removeBooking = useCallback(async (id) => {
    dispatch({ type: 'SET_LOADING' });
    try {
      await api.deleteBooking(id);
      dispatch({ type: 'REMOVE_BOOKING', payload: id });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete booking.' });
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'SET_ERROR', payload: null });
  }, []);

  const value = {
    ...state,
    isAuthenticated: !!state.token,
    handleLogin,
    handleLogout,
    fetchRooms,
    selectRoom,
    addBooking,
    removeBooking,
    clearError,
  };

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
