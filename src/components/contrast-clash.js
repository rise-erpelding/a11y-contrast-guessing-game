import { LitElement, html, css } from 'lit';
import { generateGameColors } from '../utils/color-generator.js';

class ContrastClash extends LitElement {
  static properties = {
    gameState: { type: String }, // 'start' | 'playing' | 'feedback' | 'results'
    currentRound: { type: Number },
    colors: { type: Array },
    score: { type: Number },
    lastAnswer: { type: String },
    isCorrect: { type: Boolean },
  };

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      padding: 2rem;
    }

    .container {
      max-width: 680px;
      margin: 0 auto;
    }

    /* Header */
    header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 3rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--color-border, #e5e3de);
    }

    .logo {
      font-family: var(--font-display, Georgia, serif);
      font-size: 1.75rem;
      font-weight: 400;
      font-style: italic;
      letter-spacing: -0.02em;
      color: var(--color-ink, #1a1a1a);
    }

    .round-indicator {
      font-family: var(--font-mono, monospace);
      font-size: 0.875rem;
      color: var(--color-ink-muted, #6b6b6b);
      letter-spacing: 0.05em;
    }

    /* Start Screen */
    .start-screen {
      text-align: center;
      padding: 4rem 0;
      animation: fadeIn 0.6s var(--ease-out, ease-out);
    }

    .start-screen h1 {
      font-family: var(--font-display, Georgia, serif);
      font-size: clamp(2.5rem, 8vw, 4rem);
      font-weight: 400;
      font-style: italic;
      margin-bottom: 1.5rem;
      letter-spacing: -0.03em;
      line-height: 1.1;
    }

    .start-screen p {
      font-size: 1rem;
      color: var(--color-ink-muted, #6b6b6b);
      max-width: 380px;
      margin: 0 auto 3rem;
      line-height: 1.7;
    }

    .start-screen .rule {
      display: flex;
      align-items: center;
      gap: 1rem;
      text-align: left;
      margin: 0 auto 1rem;
      max-width: 340px;
      font-size: 0.875rem;
    }

    .rule-number {
      flex-shrink: 0;
      width: 1.75rem;
      height: 1.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--color-border, #e5e3de);
      border-radius: 50%;
      font-size: 0.75rem;
    }

    /* Buttons */
    .btn {
      font-family: var(--font-mono, monospace);
      font-size: 0.875rem;
      padding: 1rem 2rem;
      border: 1px solid var(--color-ink, #1a1a1a);
      background: var(--color-ink, #1a1a1a);
      color: var(--color-bg, #f8f7f4);
      cursor: pointer;
      transition: all 0.2s var(--ease-out, ease-out);
      letter-spacing: 0.05em;
    }

    .btn:hover {
      background: transparent;
      color: var(--color-ink, #1a1a1a);
    }

    .btn:active {
      transform: scale(0.98);
    }

    .btn-secondary {
      background: transparent;
      color: var(--color-ink, #1a1a1a);
    }

    .btn-secondary:hover {
      background: var(--color-ink, #1a1a1a);
      color: var(--color-bg, #f8f7f4);
    }

    /* Game Screen */
    .game-screen {
      animation: fadeIn 0.4s var(--ease-out, ease-out);
    }

    .color-comparison {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .color-card {
      aspect-ratio: 4/3;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 0.5rem;
      padding: 2rem;
      transition: transform 0.3s var(--ease-out, ease-out);
    }

    .color-card:hover {
      transform: scale(1.02);
    }

    .color-card .sample-text {
      font-family: var(--font-display, Georgia, serif);
      font-size: clamp(1.5rem, 4vw, 2rem);
      font-style: italic;
      margin-bottom: 0.5rem;
    }

    .color-card .label {
      font-family: var(--font-mono, monospace);
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      opacity: 0.8;
    }

    .question {
      text-align: center;
      margin-bottom: 2rem;
    }

    .question h2 {
      font-family: var(--font-display, Georgia, serif);
      font-size: 1.5rem;
      font-weight: 400;
      margin-bottom: 0.5rem;
    }

    .question p {
      font-size: 0.875rem;
      color: var(--color-ink-muted, #6b6b6b);
    }

    .options {
      display: flex;
      gap: 0.75rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .option-btn {
      font-family: var(--font-mono, monospace);
      font-size: 0.875rem;
      padding: 1rem 1.5rem;
      border: 1px solid var(--color-border, #e5e3de);
      background: var(--color-surface, #fff);
      color: var(--color-ink, #1a1a1a);
      cursor: pointer;
      transition: all 0.2s var(--ease-out, ease-out);
      letter-spacing: 0.02em;
      min-width: 120px;
    }

    .option-btn:hover {
      border-color: var(--color-ink, #1a1a1a);
      background: var(--color-ink, #1a1a1a);
      color: var(--color-bg, #f8f7f4);
    }

    .option-btn:active {
      transform: scale(0.98);
    }

    /* Feedback Screen */
    .feedback-screen {
      animation: fadeIn 0.3s var(--ease-out, ease-out);
    }

    .feedback-banner {
      text-align: center;
      padding: 1.5rem;
      margin-bottom: 2rem;
      border-radius: 0.5rem;
      animation: slideIn 0.4s var(--ease-out, ease-out);
    }

    .feedback-banner.correct {
      background: #e8f5e3;
      border: 1px solid #4a7c42;
    }

    .feedback-banner.incorrect {
      background: #fce8e5;
      border: 1px solid #a63d2f;
    }

    .feedback-banner h3 {
      font-family: var(--font-display, Georgia, serif);
      font-size: 1.25rem;
      font-weight: 400;
      margin-bottom: 0.25rem;
    }

    .feedback-banner.correct h3 {
      color: #2d5a27;
    }

    .feedback-banner.incorrect h3 {
      color: #a63d2f;
    }

    .feedback-banner p {
      font-size: 0.875rem;
      color: var(--color-ink-muted, #6b6b6b);
    }

    .contrast-details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .contrast-card {
      padding: 1.25rem;
      background: var(--color-surface, #fff);
      border: 1px solid var(--color-border, #e5e3de);
      border-radius: 0.5rem;
    }

    .contrast-card .color-label {
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--color-ink-muted, #6b6b6b);
      margin-bottom: 0.5rem;
    }

    .contrast-card .ratio {
      font-size: 1.5rem;
      font-weight: 500;
      margin-bottom: 0.25rem;
    }

    .contrast-card .status {
      font-size: 0.75rem;
      letter-spacing: 0.05em;
    }

    .contrast-card .status.pass {
      color: #2d5a27;
    }

    .contrast-card .status.fail {
      color: #a63d2f;
    }

    .next-btn-container {
      text-align: center;
    }

    /* Results Screen */
    .results-screen {
      text-align: center;
      padding: 3rem 0;
      animation: fadeIn 0.6s var(--ease-out, ease-out);
    }

    .results-screen h2 {
      font-family: var(--font-display, Georgia, serif);
      font-size: 2rem;
      font-weight: 400;
      font-style: italic;
      margin-bottom: 0.5rem;
    }

    .score-display {
      font-size: 4rem;
      font-weight: 500;
      margin: 2rem 0;
      letter-spacing: -0.02em;
    }

    .score-display span {
      color: var(--color-ink-muted, #6b6b6b);
      font-weight: 400;
    }

    .score-message {
      font-size: 1rem;
      color: var(--color-ink-muted, #6b6b6b);
      margin-bottom: 3rem;
      max-width: 320px;
      margin-left: auto;
      margin-right: auto;
    }

    .hex-display {
      font-family: var(--font-mono, monospace);
      font-size: 0.875rem;
      color: var(--color-ink-muted, #6b6b6b);
      margin-top: 1rem;
      letter-spacing: 0.05em;
    }

    /* Animations */
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* Responsive */
    @media (max-width: 480px) {
      :host {
        padding: 1rem;
      }

      .color-comparison {
        grid-template-columns: 1fr;
      }

      .color-card {
        aspect-ratio: 16/9;
      }

      .contrast-details {
        grid-template-columns: 1fr;
      }

      .options {
        flex-direction: column;
      }

      .option-btn {
        width: 100%;
      }
    }
  `;

  constructor() {
    super();
    this.gameState = 'start';
    this.currentRound = 0;
    this.colors = [];
    this.score = 0;
    this.lastAnswer = '';
    this.isCorrect = false;
  }

  startGame() {
    this.colors = generateGameColors(10);
    this.currentRound = 0;
    this.score = 0;
    this.gameState = 'playing';
  }

  submitAnswer(answer) {
    const currentColor = this.colors[this.currentRound];
    this.lastAnswer = answer;
    this.isCorrect = answer === currentColor.answer;

    if (this.isCorrect) {
      this.score++;
    }

    this.gameState = 'feedback';
  }

  nextRound() {
    if (this.currentRound < 9) {
      this.currentRound++;
      this.gameState = 'playing';
    } else {
      this.gameState = 'results';
    }
  }

  getScoreMessage() {
    if (this.score === 10) return "Perfect! You have an exceptional eye for contrast.";
    if (this.score >= 8) return "Excellent work! You've got a strong grasp of WCAG contrast.";
    if (this.score >= 6) return "Good effort! The middle tones can be tricky.";
    if (this.score >= 4) return "Not bad! Keep practicing those threshold cases.";
    return "Contrast can be counterintuitive. Give it another go!";
  }

  renderStart() {
    return html`
      <div class="start-screen">
        <h1>Contrast Clash</h1>
        <p>Test your eye for accessibility. Can you tell which text colors meet WCAG AA standards?</p>

        <div class="rule">
          <span class="rule-number">1</span>
          <span>You'll see 10 colors with black and white text</span>
        </div>
        <div class="rule">
          <span class="rule-number">2</span>
          <span>Pick which text color(s) pass the 4.5:1 contrast ratio</span>
        </div>
        <div class="rule" style="margin-bottom: 2.5rem;">
          <span class="rule-number">3</span>
          <span>Sometimes both pass—look carefully!</span>
        </div>

        <button class="btn" @click=${this.startGame}>Begin</button>
      </div>
    `;
  }

  renderPlaying() {
    const color = this.colors[this.currentRound];

    return html`
      <div class="game-screen">
        <div class="color-comparison">
          <div
            class="color-card"
            style="background-color: ${color.hex}; color: #000000;"
          >
            <span class="sample-text">Accessible</span>
            <span class="label">Black text</span>
          </div>
          <div
            class="color-card"
            style="background-color: ${color.hex}; color: #ffffff;"
          >
            <span class="sample-text">Accessible</span>
            <span class="label">White text</span>
          </div>
        </div>

        <div class="hex-display">${color.hex.toUpperCase()}</div>

        <div class="question">
          <h2>Which text is accessible?</h2>
          <p>Select the option that meets WCAG AA (4.5:1 ratio)</p>
        </div>

        <div class="options">
          <button class="option-btn" @click=${() => this.submitAnswer('black')}>
            Black text
          </button>
          <button class="option-btn" @click=${() => this.submitAnswer('white')}>
            White text
          </button>
          <button class="option-btn" @click=${() => this.submitAnswer('both')}>
            Both
          </button>
        </div>
      </div>
    `;
  }

  renderFeedback() {
    const color = this.colors[this.currentRound];
    const blackPasses = color.blackContrast >= 4.5;
    const whitePasses = color.whiteContrast >= 4.5;

    const answerLabels = {
      black: 'Black text',
      white: 'White text',
      both: 'Both'
    };

    return html`
      <div class="feedback-screen">
        <div class="feedback-banner ${this.isCorrect ? 'correct' : 'incorrect'}">
          <h3>${this.isCorrect ? 'Correct!' : 'Not quite'}</h3>
          <p>
            ${this.isCorrect
              ? `${answerLabels[color.answer]} is the right answer.`
              : `The answer was "${answerLabels[color.answer]}". You chose "${answerLabels[this.lastAnswer]}".`
            }
          </p>
        </div>

        <div class="color-comparison">
          <div
            class="color-card"
            style="background-color: ${color.hex}; color: #000000;"
          >
            <span class="sample-text">Accessible</span>
            <span class="label">Black text</span>
          </div>
          <div
            class="color-card"
            style="background-color: ${color.hex}; color: #ffffff;"
          >
            <span class="sample-text">Accessible</span>
            <span class="label">White text</span>
          </div>
        </div>

        <div class="contrast-details">
          <div class="contrast-card">
            <div class="color-label">Black on ${color.hex.toUpperCase()}</div>
            <div class="ratio">${color.blackContrast}:1</div>
            <div class="status ${blackPasses ? 'pass' : 'fail'}">
              ${blackPasses ? '✓ Passes AA' : '✗ Fails AA'}
            </div>
          </div>
          <div class="contrast-card">
            <div class="color-label">White on ${color.hex.toUpperCase()}</div>
            <div class="ratio">${color.whiteContrast}:1</div>
            <div class="status ${whitePasses ? 'pass' : 'fail'}">
              ${whitePasses ? '✓ Passes AA' : '✗ Fails AA'}
            </div>
          </div>
        </div>

        <div class="next-btn-container">
          <button class="btn" @click=${this.nextRound}>
            ${this.currentRound < 9 ? 'Next color' : 'See results'}
          </button>
        </div>
      </div>
    `;
  }

  renderResults() {
    return html`
      <div class="results-screen">
        <h2>Game Complete</h2>
        <div class="score-display">
          ${this.score}<span>/10</span>
        </div>
        <p class="score-message">${this.getScoreMessage()}</p>
        <button class="btn" @click=${this.startGame}>Play again</button>
      </div>
    `;
  }

  render() {
    return html`
      <div class="container">
        ${this.gameState !== 'start' ? html`
          <header>
            <span class="logo">Contrast Clash</span>
            ${this.gameState !== 'results' ? html`
              <span class="round-indicator">
                Round ${this.currentRound + 1} of 10 · Score: ${this.score}
              </span>
            ` : ''}
          </header>
        ` : ''}

        ${this.gameState === 'start' ? this.renderStart() : ''}
        ${this.gameState === 'playing' ? this.renderPlaying() : ''}
        ${this.gameState === 'feedback' ? this.renderFeedback() : ''}
        ${this.gameState === 'results' ? this.renderResults() : ''}
      </div>
    `;
  }
}

customElements.define('contrast-clash', ContrastClash);
