import { useState } from 'react';
import Header from '../components/Header';
import '../App.css';

function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState('');
  const [note, setNote] = useState('');

  const saveMood = () => {
    if (!selectedMood) {
      alert('Please select a mood');
      return;
    }

    const moodData = {
      mood: selectedMood,
      note: note,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem('moodData', JSON.stringify(moodData));

    alert('Mood saved successfully!');
  };

  return (
    <>
      <Header />

      <section className="mood-section">
        <h1>How are you feeling Today?</h1>

        <div className="mood-card">
          <h2>Select your mood</h2>

          <div className="moods">
            <div
              className="mood"
              onClick={() => setSelectedMood('Happy')}
            >
              <span>😄</span>
              <h3>Happy</h3>
            </div>

            <div
              className="mood"
              onClick={() => setSelectedMood('Calm')}
            >
              <span>😊</span>
              <h3>Calm</h3>
            </div>

            <div
              className="mood"
              onClick={() => setSelectedMood('Neutral')}
            >
              <span>😐</span>
              <h3>Neutral</h3>
            </div>

            <div
              className="mood"
              onClick={() => setSelectedMood('Sad')}
            >
              <span>😔</span>
              <h3>Sad</h3>
            </div>

            <div
              className="mood"
              onClick={() => setSelectedMood('Anxious')}
            >
              <span>😢</span>
              <h3>Anxious</h3>
            </div>

            <div
              className="mood"
              onClick={() => setSelectedMood('Angry')}
            >
              <span>😤</span>
              <h3>Angry</h3>
            </div>
          </div>

          {selectedMood && (
            <p className="selected-mood">
              Selected Mood: {selectedMood}
            </p>
          )}
        </div>
      </section>

      <div className="note-card">
        <h2>Add a note</h2>

        <textarea
          placeholder="What's on your mind today? Write freely..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        ></textarea>

        <button className="save-btn" onClick={saveMood}>
          Save My Mood
        </button>
      </div>

      <footer>
        <p>Mind Care - Your Mental Wellness Partner</p>
      </footer>
    </>
  );
}

export default MoodTracker;