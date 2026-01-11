import React from 'react';
import ShareButton from '../components/ShareButton';

export default function Slide1Intro({ username }) {
  return (
    <div className="slide slide1">
      <h1>@{username} — Your 2025 GitHub Wrapped</h1>
      <p>Discover your coding spirit, badges, and Octocat evolution</p>
      <ShareButton label="Share your journey" />
    </div>
  );
}
