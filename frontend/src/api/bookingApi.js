import client from './client';

export const login = (email, password) =>
  client.post('/login', { email, password });

export const logout = () => client.post('/logout');

export const getRooms = () => client.get('/rooms');

export const getRoomBookings = (roomId) =>
  client.get(`/rooms/${roomId}/bookings`);

export const createBooking = (data) => client.post('/bookings', data);

export const deleteBooking = (id) => client.delete(`/bookings/${id}`);
