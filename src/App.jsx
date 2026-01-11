import React from 'react';
import Slide1Intro from './slides/Slide1Intro';

function App() {
  const username = "user123"; // later fetch dynamically
  return (
    <div className="App">
      <Slide1Intro username={username} />
    </div>
  );
}

export default App;
