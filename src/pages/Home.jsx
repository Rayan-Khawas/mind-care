import { Link } from 'react-router-dom';
import Header from '../components/Header';
import '../App.css';


function Home() {
  return (
    <>
      <Header />

      <section className="home">
        <div className="home-content">
          <h1>
            Your Mental <br />
            Wellness <br />
            Partner
          </h1>
          <p>
            Track your feelings, book sessions with therapists,
            and take small steps toward a healthier mind every day.
          </p>
          <div className="buttons">
            <button className="btn1">
              <Link className="relatedtonav" to="/mood">Track My Mood</Link>
            </button>
            <button className="btn2">
              <Link className="relatedtonav" to="/appointment">Book a Session</Link>
            </button>
          </div>
        </div>
      </section>

      <section className="characteristics">
        <div className="first-card">
          <p className="hint">Small daily check-ins can make a big difference.</p>
        </div>
        <div className="card">
          <h2>Mood Tracker</h2>
          <p>Track your daily emotions easily.</p>
        </div>
        <div className="card">
          <h2>Appointments</h2>
          <p>Book sessions with specialists.</p>
        </div>
        <div className="card">
          <h2>Journal</h2>
          <p>Write your daily thoughts safely.</p>
        </div>
      </section>

      <footer>
        <p>Mind Care - Your Mental Wellness Partner</p>
      </footer>
    </>
  );
}

export default Home;