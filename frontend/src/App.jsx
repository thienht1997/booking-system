import { useBooking } from './context/BookingContext';
import LoginForm from './components/LoginForm';
import RoomList from './components/RoomList';
import BookingList from './components/BookingList';
import BookingForm from './components/BookingForm';
import './App.css';

function App() {
  const { isAuthenticated, handleLogout, user } = useBooking();

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Booking System</h1>
        <div className="header-right">
          <span className="user-info">{user?.name || 'Admin'}</span>
          <button className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="app-main">
        <RoomList />
        <div className="content">
          <BookingList />
          <BookingForm />
        </div>
      </main>
    </div>
  );
}

export default App;
