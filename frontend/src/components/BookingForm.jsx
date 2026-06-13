import { useForm } from 'react-hook-form';
import { useBooking } from '../context/BookingContext';

export default function BookingForm() {
  const { selectedRoomId, addBooking, loading, error, clearError } =
    useBooking();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    clearError();
    try {
      await addBooking({
        room_id: selectedRoomId,
        user_name: data.user_name,
        start_time: new Date(data.start_time).toISOString(),
        end_time: new Date(data.end_time).toISOString(),
      });
      reset();
    } catch {
      // error handled by context
    }
  };

  if (!selectedRoomId) return null;

  return (
    <div className="booking-form">
      <h3>New Booking</h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label htmlFor="user_name">Your Name</label>
          <input
            id="user_name"
            type="text"
            placeholder="Enter your name"
            {...register('user_name', {
              required: 'Name is required',
              maxLength: { value: 255, message: 'Name is too long' },
            })}
          />
          {errors.user_name && (
            <span className="field-error">{errors.user_name.message}</span>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="start_time">Start Time</label>
            <input
              id="start_time"
              type="datetime-local"
              {...register('start_time', {
                required: 'Start time is required',
              })}
            />
            {errors.start_time && (
              <span className="field-error">{errors.start_time.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="end_time">End Time</label>
            <input
              id="end_time"
              type="datetime-local"
              {...register('end_time', {
                required: 'End time is required',
              })}
            />
            {errors.end_time && (
              <span className="field-error">{errors.end_time.message}</span>
            )}
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Booking...' : 'Create Booking'}
        </button>
      </form>
    </div>
  );
}
