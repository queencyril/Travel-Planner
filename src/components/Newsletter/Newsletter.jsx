import React, { useState } from "react";
import './Newsletter.css'

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter a valid email!");
    alert(`Thanks for subscribing with ${email}!`);
    setEmail("");
  };

  return (
    <div className="video-container">
      <video autoPlay loop muted playsInline className="background-video">
        <source src="/assets/footerbg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>


    <section className="newsletter">
      <h2>Subscribe to our Newsletter</h2>
      <p>Get the latest travel deals and updates straight to your inbox.</p>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Subscribe</button>
      </form>
    </section>
    </div>
  );
};

export default Newsletter;
