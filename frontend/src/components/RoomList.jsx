import { useEffect } from 'react';
import { useBooking } from '../context/BookingContext';

export default function RoomList() {
  const { rooms, selectedRoomId, fetchRooms, selectRoom } = useBooking();

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  return (
    <aside className="room-list">
      <h2>Rooms</h2>
      <ul>
        {rooms.map((room) => (
          <li
            key={room.id}
            className={`room-item ${selectedRoomId === room.id ? 'active' : ''}`}
            onClick={() => selectRoom(room.id)}
          >
            <span className="room-name">{room.name}</span>
            <span className="room-capacity">{room.capacity} seats</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
