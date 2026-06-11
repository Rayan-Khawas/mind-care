import Header from '../components/Header';
import '../App.css';

function About() {
  return (
    <>
      <Header />

      <section className="about">
        <h1>About Mind Care</h1>
        <p className="subtitle">Our mission is your peace of mind.</p>

        <div className="mission-card">
          <h2>Mission</h2>
          <p>
            Mind Care is to promote mental wellness by offering a safe,
            supportive,and inclusive environment where individuals can grow,heal
            ,and thrive.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-card">
          <h2>Contact Us</h2>
          <div style={{display:'flex', flexDirection:'column', gap:'20px'}}>
            <input type="text" placeholder="Your name" />
            <input type="email" placeholder="Your email" />
            <textarea placeholder="Your message..."></textarea>
            <button type="button">Send Message</button>
          </div>
        </div>
      </section>

      <footer>
        <p>Mind Care - Your Mental Wellness Partner</p>
      </footer>
    </>
  );
}

export default About;