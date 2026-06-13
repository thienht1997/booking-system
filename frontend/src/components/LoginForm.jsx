import { useForm } from 'react-hook-form';
import { useBooking } from '../context/BookingContext';

export default function LoginForm() {
  const { handleLogin, loading, error, clearError } = useBooking();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: 'admin@example.com', password: 'password' },
  });

  const onSubmit = async (data) => {
    clearError();
    try {
      await handleLogin(data.email, data.password);
    } catch {
      // error handled by context
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Booking System</h1>
        <p className="subtitle">Co-Working Space Management</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Invalid email address',
                },
              })}
            />
            {errors.email && (
              <span className="field-error">{errors.email.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              {...register('password', { required: 'Password is required' })}
            />
            {errors.password && (
              <span className="field-error">{errors.password.message}</span>
            )}
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
