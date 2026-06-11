import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <div className="logo">Mind Care</div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/mood">Mood Tracker</Link>
        <Link to="/appointment">Appointment</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;