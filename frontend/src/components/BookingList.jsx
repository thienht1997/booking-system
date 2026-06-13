import { useBooking } from '../context/BookingContext';

function formatDateTime(iso) {
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function BookingList() {
  const { bookings, rooms, selectedRoomId, removeBooking, loading } =
    useBooking();

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);

  if (!selectedRoomId) {
    return (
      <div className="booking-list empty-state">
        <p>Select a room to view its bookings</p>
      </div>
    );
  }

  return (
    <div className="booking-list">
      <h2>{selectedRoom?.name} - Bookings</h2>

      {bookings.length === 0 ? (
        <p className="no-bookings">No bookings for this room yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Start</th>
              <th>End</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.user_name}</td>
                <td>{formatDateTime(booking.start_time)}</td>
                <td>{formatDateTime(booking.end_time)}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeBooking(booking.id)}
                    disabled={loading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
