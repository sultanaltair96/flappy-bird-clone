/**
 * @fileoverview Input Handler — captures keyboard, mouse, and touch events and
 * maps them to game actions (flap, start, restart, menu navigation).
 */

class Input {
  constructor(game) {
    this.game = game;
    this.canvas = game.canvas;

    this.onFlap = null;
    this.onStart = null;
    this.onRestart = null;
    this.onMenu = null;

    this._boundKeyDown = this.handleKeyDown.bind(this);
    this._boundPointerDown = this.handlePointerDown.bind(this);
    this._boundTouchStart = this.handleTouchStart.bind(this);

    window.addEventListener('keydown', this._boundKeyDown);
    this.canvas.addEventListener('mousedown', this._boundPointerDown);
    this.canvas.addEventListener('touchstart', this._boundTouchStart, { passive: false });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  destroy() {
    window.removeEventListener('keydown', this._boundKeyDown);
    this.canvas.removeEventListener('mousedown', this._boundPointerDown);
    this.canvas.removeEventListener('touchstart', this._boundTouchStart);
  }

  handleKeyDown(e) {
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'Enter') {
      e.preventDefault();
      this.handleAction('flap');
    }

    if (e.code === 'Escape') {
      if (this.game.state === STATES.LEADERBOARD || this.game.state === STATES.NAME_ENTRY) {
        if (this.onMenu) this.onMenu();
      }
    }
  }

  handlePointerDown(e) {
    if (e.button !== 0) return;
    e.preventDefault();
    this.handleAction('flap');
  }

  handleTouchStart(e) {
    e.preventDefault();
    this.handleAction('flap');
  }

  handleAction(action) {
    if (this.game.state === STATES.PLAYING) {
      this.game.bird.flap();
      if (this.onFlap) this.onFlap();
    } else if (this.game.state === STATES.MENU) {
      if (this.onStart) this.onStart();
      this.game.start();
      // Immediate flap on start
      setTimeout(() => this.game.bird.flap(), 50);
    } else if (this.game.state === STATES.DEAD) {
      if (this.onRestart) this.onRestart();
      this.game.start();
      setTimeout(() => this.game.bird.flap(), 50);
    }
  }
}
