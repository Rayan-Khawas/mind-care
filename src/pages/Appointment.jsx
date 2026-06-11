import { useState } from 'react';
import Header from '../components/Header';
import '../App.css';

function Appointment() {
  const [therapist, setTherapist] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (!therapist || !date || !time) {
      alert('Please complete all fields');
      return;
    }

    const appointmentData = {
      therapist,
      date,
      time,
    };

    localStorage.setItem('appointment', JSON.stringify(appointmentData));

    setConfirmed(true);
    alert('Appointment Confirmed!');
  };

  return (
    <>
      <Header />

      <section className="appointment-section">
        <h1>Book a Session</h1>

        <div className="appointment-card">
          <h2>1. Choose a Therapist</h2>

          <div
            className="therapist"
            onClick={() => setTherapist('Dr. Sara')}
            style={{
              border: therapist === 'Dr. Sara' ? '2px solid green' : '',
              cursor: 'pointer',
            }}
          >
            <div className="therapist-info">
              <span className="emoji">👩‍⚕️</span>
              <div>
                <h3>Dr. Sara</h3>
              </div>
            </div>
          </div>

          <div
            className="therapist"
            onClick={() => setTherapist('Dr. Jamal')}
            style={{
              border: therapist === 'Dr. Jamal' ? '2px solid green' : '',
              cursor: 'pointer',
            }}
          >
            <div className="therapist-info">
              <span className="emoji">👨‍⚕️</span>
              <div>
                <h3>Dr. Jamal</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Date */}
      <div className="time-card">
        <h2>2. Select Date</h2>
        <div className="select-box">
          <select value={date} onChange={(e) => setDate(e.target.value)}>
            <option value="">Choose Date</option>
            <option>June 5, 2026</option>
            <option>June 6, 2026</option>
            <option>June 7, 2026</option>
          </select>
        </div>
      </div>

      {/* Time */}
      <div className="time-card">
        <h2>3. Select Time</h2>
        <div className="Time">
          {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM'].map((t) => (
            <button
              key={t}
              onClick={() => setTime(t)}
              style={{
                background: time === t ? '#3123ad' : '',
                color: time === t ? 'white' : '',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Confirm */}
      <button className="confirm-btn" onClick={handleConfirm}>
        Confirm Appointment
      </button>

      {/* Confirmation Message */}
      {confirmed && (
        <div className="confirmation-box">
          <h3>Appointment Confirmed ✅</h3>
          <p>Therapist: {therapist}</p>
          <p>Date: {date}</p>
          <p>Time: {time}</p>
        </div>
      )}

      <footer>
        <p>Mind Care - Your Mental Wellness Partner</p>
      </footer>
    </>
  );
}

export default Appointment;