import React, { useEffect, useState } from 'react';

const EASY_BRANDS = [
  { name: 'Airbnb', domain: 'airbnb.com', category: 'Travel', aliases: ['air bnb'] },
  { name: 'Apple', domain: 'apple.com', category: 'Technology', aliases: [] },
  { name: 'Adidas', domain: 'adidas.com', category: 'Fashion', aliases: ['adidas originals'] },
  { name: 'Amazon', domain: 'amazon.com', category: 'Shopping', aliases: [] },
  { name: 'Netflix', domain: 'netflix.com', category: 'Entertainment', aliases: [] },
  { name: 'Spotify', domain: 'spotify.com', category: 'Music', aliases: [] },
  { name: 'Target', domain: 'target.com', category: 'Shopping', aliases: [] },
  { name: 'Starbucks', domain: 'starbucks.com', category: 'Food & drink', aliases: ['starbucks coffee'] },
  { name: 'LEGO', domain: 'lego.com', category: 'Toys', aliases: ['legos'] },
  { name: 'Nike', domain: 'nike.com', category: 'Fashion', aliases: [] },
  { name: 'YouTube', domain: 'youtube.com', category: 'Entertainment', aliases: ['youtube music'] },
  { name: 'McDonald’s', domain: 'mcdonalds.com', category: 'Food & drink', aliases: ['mcdonalds'] },
  { name: 'IKEA', domain: 'ikea.com', category: 'Home', aliases: ['ikea'] },
  { name: 'Google', domain: 'google.com', category: 'Technology', aliases: ['google search'] },
  { name: 'Puma', domain: 'puma.com', category: 'Fashion', aliases: [] },
  { name: 'eBay', domain: 'ebay.com', category: 'Shopping', aliases: ['ebay'] },
];

const MEDIUM_BRANDS = [
  { name: 'Disney', domain: 'disney.com', category: 'Entertainment', aliases: [] },
  { name: 'Microsoft', domain: 'microsoft.com', category: 'Technology', aliases: ['ms'] },
  { name: 'Samsung', domain: 'samsung.com', category: 'Technology', aliases: [] },
  { name: 'Nintendo', domain: 'nintendo.com', category: 'Gaming', aliases: [] },
  { name: 'Coca-Cola', domain: 'coca-cola.com', category: 'Food & drink', aliases: ['coca cola', 'coke'] },
  { name: 'Pepsi', domain: 'pepsi.com', category: 'Food & drink', aliases: [] },
  { name: 'Ford', domain: 'ford.com', category: 'Automotive', aliases: [] },
  { name: 'Uber', domain: 'uber.com', category: 'Transport', aliases: [] },
  { name: 'Snapchat', domain: 'snapchat.com', category: 'Social media', aliases: ['snap'] },
  { name: 'Twitch', domain: 'twitch.tv', category: 'Entertainment', aliases: [] },
  { name: 'Dropbox', domain: 'dropbox.com', category: 'Technology', aliases: [] },
  { name: 'Slack', domain: 'slack.com', category: 'Technology', aliases: [] },
  { name: 'Etsy', domain: 'etsy.com', category: 'Shopping', aliases: [] },
  { name: 'Zoom', domain: 'zoom.us', category: 'Technology', aliases: ['zoom video'] },
  { name: 'Mastercard', domain: 'mastercard.com', category: 'Finance', aliases: ['master card'] },
  { name: 'Walmart', domain: 'walmart.com', category: 'Shopping', aliases: ['wal mart'] },
];

const HARD_BRANDS = [
  { name: 'Aesop', domain: 'aesop.com', category: 'Skincare', aliases: ['e-sop'] },
  { name: 'Oatly', domain: 'oatly.com', category: 'Food & drink', aliases: [] },
  { name: 'YETI', domain: 'yeti.com', category: 'Outdoors', aliases: ['yeti'] },
  { name: 'Sonos', domain: 'sonos.com', category: 'Audio', aliases: [] },
  { name: 'Mailchimp', domain: 'mailchimp.com', category: 'Technology', aliases: ['mail chimp'] },
  { name: 'Allbirds', domain: 'allbirds.com', category: 'Fashion', aliases: ['all birds'] },
  { name: 'Fjällräven', domain: 'fjallraven.com', category: 'Outdoors', aliases: ['fjallraven'] },
  { name: 'MUBI', domain: 'mubi.com', category: 'Entertainment', aliases: ['mubi'] },
  { name: 'Away', domain: 'awaytravel.com', category: 'Travel', aliases: ['away travel'] },
  { name: 'Everlane', domain: 'everlane.com', category: 'Fashion', aliases: [] },
  { name: 'Casper', domain: 'casper.com', category: 'Home', aliases: [] },
  { name: 'Huel', domain: 'huel.com', category: 'Food & drink', aliases: [] },
  { name: 'Blue Bottle Coffee', domain: 'bluebottlecoffee.com', category: 'Food & drink', aliases: ['blue bottle', 'blue bottle coffee'] },
  { name: 'WHOOP', domain: 'whoop.com', category: 'Fitness', aliases: ['whoop'] },
  { name: 'Peak Design', domain: 'peakdesign.com', category: 'Photography', aliases: ['peakdesign'] },
  { name: 'Rothy’s', domain: 'rothys.com', category: 'Fashion', aliases: ['rothys', 'rothy’s'] },
];

const DIFFICULTIES = {
  easy: { label: 'Easy', description: 'Everyday icons', brands: EASY_BRANDS },
  medium: { label: 'Medium', description: 'A little trickier', brands: MEDIUM_BRANDS },
  hard: { label: 'Hard', description: 'Less familiar brands', brands: HARD_BRANDS },
};

const ROUND_TIME_LIMIT = 20;
const token = import.meta.env.VITE_LOGO_DEV_TOKEN || 'pk_DNBCir7HSGKFBkFCMlvCxA';

let audioContext;

function getAudioContext() {
  if (!audioContext) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioContext = new AudioContext();
  }
  if (audioContext?.state === 'suspended') audioContext.resume();
  return audioContext;
}

function playTone(frequency, start, duration, type = 'sine', gainAmount = 0.08) {
  const context = getAudioContext();
  if (!context) return;

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, context.currentTime + start);
  gain.gain.setValueAtTime(gainAmount, context.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(context.currentTime + start);
  oscillator.stop(context.currentTime + start + duration);
}

function playCorrectSound() {
  playTone(523.25, 0, 0.12);
  playTone(659.25, 0.11, 0.12);
  playTone(783.99, 0.22, 0.22);
}

function playWrongSound() {
  playTone(220, 0, 0.16, 'triangle', 0.09);
  playTone(174.61, 0.14, 0.24, 'triangle', 0.08);
}

function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase();
}

function logoUrl(domain) {
  if (!token) return '';
  const params = new URLSearchParams({ token, size: '320', format: 'png' });
  return `https://img.logo.dev/${domain}?${params.toString()}`;
}

function App() {
  const [game, setGame] = useState([]);
  const [nickname, setNickname] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [difficulty, setDifficulty] = useState('easy');
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [guess, setGuess] = useState('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [status, setStatus] = useState('playing');
  const [message, setMessage] = useState('');
  const [imageError, setImageError] = useState(false);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_LIMIT);
  const [hintUsed, setHintUsed] = useState(false);
  const current = game[round];
  const finished = started && round >= game.length;
  const answerLetters = current?.name.replace(/[^a-z0-9]/gi, '');

  useEffect(() => {
    if (!started || status !== 'playing' || finished) return undefined;

    const intervalId = window.setInterval(() => {
      setTimeLeft((remaining) => Math.max(remaining - 1, 0));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [finished, round, started, status]);

  useEffect(() => {
    if (!started || timeLeft !== 0 || status !== 'playing' || finished) return;

    setStreak(0);
    setMessage(`Time’s up — it was ${current.name}.`);
    playWrongSound();
    setStatus('timedOut');
  }, [current, finished, started, status, timeLeft]);

  function startGame(event) {
    event.preventDefault();
    getAudioContext();
    const selectedBrands = [...DIFFICULTIES[difficulty].brands];
    for (let i = selectedBrands.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [selectedBrands[i], selectedBrands[j]] = [selectedBrands[j], selectedBrands[i]];
    }

    setGame(selectedBrands);
    setPlayerName(nickname.trim());
    setRound(0);
    setGuess('');
    setScore(0);
    setStreak(0);
    setMessage('');
    setImageError(false);
    setTimeLeft(ROUND_TIME_LIMIT);
    setHintUsed(false);
    setStatus('playing');
    setStarted(true);
  }

  function submitGuess(event) {
    event.preventDefault();
    if (status !== 'playing' || timeLeft === 0 || !guess.trim()) return;

    const accepted = [current.name, ...current.aliases].some(
      (answer) => normalize(answer) === normalize(guess),
    );
    if (accepted) {
      setScore((value) => value + 1);
      setStreak((value) => value + 1);
      setMessage('That’s the one. Nice work!');
      playCorrectSound();
      setStatus('correct');
    } else {
      setStreak(0);
      setMessage(`Not quite — it was ${current.name}.`);
      playWrongSound();
      setStatus('missed');
    }
  }

  function advance() {
    setRound((value) => value + 1);
    setGuess('');
    setMessage('');
    setStatus('playing');
    setImageError(false);
    setTimeLeft(ROUND_TIME_LIMIT);
    setHintUsed(false);
  }

  function skip() {
    if (status !== 'playing' || timeLeft === 0) return;
    setStreak(0);
    setMessage(`It was ${current.name}.`);
    playWrongSound();
    setStatus('missed');
  }

  function restart() {
    setStarted(false);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href={import.meta.env.BASE_URL} aria-label="Logo Master home">
          <span className="wordmark-mark">L<span>.</span></span>
          <span>LOGO MASTER</span>
        </a>
        <div className="topbar-note">
          <span className="live-dot" /> {started ? `PLAYER: ${playerName.toUpperCase()}` : 'THE DAILY BRAND QUIZ'}
        </div>
      </header>

      {!started ? (
        <section className="setup-layout">
          <div className="intro">
            <div className="eyebrow"><span>01</span> &nbsp; YOUR NEXT CHALLENGE</div>
            <h1>Ready to<br /><em>play?</em></h1>
            <p className="intro-copy">Pick a name and a level. Each logo gives you 20 seconds to prove your brand instincts.</p>
          </div>

          <section className="quiz-card setup-card" aria-label="Game setup">
            <div className="card-topline">
              <span>PLAYER SETUP</span>
              <span>16 LOGOS</span>
            </div>
            <div className="progress-track"><span style={{ width: '0%' }} /></div>
            <form className="setup-form" onSubmit={startGame}>
              <label className="name-field">
                <span>YOUR NICKNAME</span>
                <input
                  className="name-input"
                  type="text"
                  autoComplete="nickname"
                  maxLength={20}
                  placeholder="What should we call you?"
                  value={nickname}
                  onChange={(event) => setNickname(event.target.value)}
                  required
                />
              </label>

              <fieldset>
                <legend>CHOOSE YOUR LEVEL</legend>
                <div className="level-options">
                  {Object.entries(DIFFICULTIES).map(([key, level]) => (
                    <label className={`level-option ${difficulty === key ? 'selected' : ''}`} key={key}>
                      <input
                        type="radio"
                        name="difficulty"
                        value={key}
                        checked={difficulty === key}
                        onChange={() => setDifficulty(key)}
                      />
                      <span className="level-name">{level.label}</span>
                      <span className="level-description">{level.description}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <button className="primary-button start-button" type="submit" disabled={!nickname.trim()}>
                START GAME <span>↗</span>
              </button>
            </form>
          </section>
        </section>
      ) : (
      <section className="game-layout">
        <div className="intro">
          <div className="eyebrow"><span>{DIFFICULTIES[difficulty].label.toUpperCase()}</span> &nbsp; THE RECOGNITION GAME</div>
          <h1>Know your<br /><em>brands?</em></h1>
          <p className="intro-copy">{playerName}, trust your instincts and see how many brands you can recognize.</p>

          <div className="stats">
            <div className="stat">
              <span className="stat-label">SCORE</span>
              <strong>{score}<small> / {game.length}</small></strong>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-label">STREAK</span>
              <strong>{streak}<small> in a row</small></strong>
            </div>
          </div>
        </div>

        <section className="quiz-card" aria-label="Logo guessing game">
          <div className="card-topline">
            <span>{finished ? 'ROUND COMPLETE' : `ROUND ${String(round + 1).padStart(2, '0')}`}</span>
            {!finished && (
              <span className="round-meta">
                <span>{String(game.length - round).padStart(2, '0')} LEFT</span>
                <span
                  className={`round-time ${timeLeft <= 5 ? 'urgent' : ''}`}
                  role="timer"
                  aria-label={`${timeLeft} seconds remaining`}
                >
                  00:{String(timeLeft).padStart(2, '0')}
                </span>
              </span>
            )}
          </div>
          <div className="progress-track" aria-label={`${finished ? 100 : (round / game.length) * 100}% complete`}>
            <span style={{ width: `${finished ? 100 : (round / game.length) * 100}%` }} />
          </div>

          {finished ? (
            <div className="result-panel">
              <div className="result-icon">{score === game.length ? '✦' : '✓'}</div>
              <span className="stat-label">THAT’S A WRAP</span>
              <h2>{score === game.length ? 'Flawless.' : 'Good eye.'}</h2>
              <p>{playerName}, you recognized <strong>{score}</strong> out of {game.length} brands.</p>
              <button className="primary-button" onClick={restart}>PLAY AGAIN <span>↗</span></button>
            </div>
          ) : (
            <>
              <div
                className={`logo-stage ${status !== 'playing' ? 'revealed' : ''}`}
                style={{
                  '--logo-blur': `${1 + (timeLeft / ROUND_TIME_LIMIT) * 4}px`,
                  '--logo-alpha': 0.28 + (timeLeft / ROUND_TIME_LIMIT) * 0.18,
                }}
              >
                <div className="stage-corner corner-tl" />
                <div className="stage-corner corner-tr" />
                <div className="stage-corner corner-bl" />
                <div className="stage-corner corner-br" />
                {token && !imageError ? (
                  <img
                    className="brand-logo"
                    src={logoUrl(current.domain)}
                    alt={status === 'playing' ? 'Logo to identify' : current.name}
                    onError={() => setImageError(true)}
                  />
                ) : token ? (
                  <div className="logo-placeholder image-error" role="img" aria-label="Logo image unavailable">
                    <span className="placeholder-ring">!</span>
                    <span>LOGO IMAGE UNAVAILABLE</span>
                  </div>
                ) : (
                  <div className="logo-placeholder" aria-hidden="true">
                    <span className="placeholder-ring">?</span>
                    <span>ADD YOUR LOGO.DEV KEY</span>
                  </div>
                )}
                {status === 'playing' && (
                  <div
                    className="logo-veil"
                    aria-hidden="true"
                    style={{ opacity: 0.15 + (timeLeft / ROUND_TIME_LIMIT) * 0.35 }}
                  />
                )}
                <span className="hint-chip">{current.category.toUpperCase()}</span>
              </div>

              <div className="question-copy">
                <span className="stat-label">{status === 'playing' ? 'DOES THIS LOOK FAMILIAR?' : 'THE ANSWER'}</span>
                <h2>{status === 'playing' ? 'Name that logo.' : current.name}</h2>
              </div>

              {status === 'playing' ? (
                <form className="guess-form" onSubmit={submitGuess}>
                  <label className="sr-only" htmlFor="brand-guess">Your guess</label>
                  <input
                    id="brand-guess"
                    autoComplete="off"
                    placeholder="Type your guess..."
                    value={guess}
                    onChange={(event) => setGuess(event.target.value)}
                  />
                  <button className="submit-button" type="submit" disabled={!guess.trim()} aria-label="Submit guess">↗</button>
                </form>
              ) : (
                <div className={`feedback ${status}`} role="status">
                  <span>{status === 'correct' ? '✦' : '↗'}</span>
                  {message}
                </div>
              )}

              {status === 'playing' && (
                <>
                  <div className="guess-tools">
                    <button
                      className="hint-button"
                      type="button"
                      disabled={hintUsed}
                      onClick={() => setHintUsed(true)}
                    >
                      {hintUsed ? 'CLUE USED' : 'REVEAL CLUE'} <span>↗</span>
                    </button>
                    <span className="keyboard-hint">PRESS <kbd>ENTER</kbd> TO GUESS</span>
                  </div>
                  {hintUsed && (
                    <div className="hint-message" role="status" aria-live="polite">
                      STARTS WITH <strong>{answerLetters[0]}</strong>
                      <span className="hint-separator">·</span>
                      {answerLetters.length} LETTERS
                    </div>
                  )}
                </>
              )}

              <div className="card-footer">
                {status === 'playing' ? (
                  <button className="skip-button" onClick={skip}>I’M NOT SURE <span>→</span></button>
                ) : (
                  <>
                    <span className="keyboard-hint">
                      {status === 'correct' ? '+1 POINT' : status === 'timedOut' ? 'TIME’S UP' : 'KEEP GOING'}
                    </span>
                    <button className="skip-button" onClick={advance}>NEXT LOGO <span>→</span></button>
                  </>
                )}
              </div>
            </>
          )}
        </section>
      </section>
      )}

      <footer className="page-footer">
        <span>MADE FOR THE CURIOUS.</span>
        <span>{started ? `16 LOGOS · ${DIFFICULTIES[difficulty].label.toUpperCase()}` : 'CHOOSE YOUR CHALLENGE'}</span>
      </footer>
    </main>
  );
}

export default App;
