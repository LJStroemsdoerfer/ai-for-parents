/**
 * Gemeinsamer Unterbau für die Rate- und Zuordnungsspiele in Games4Kids
 * (Anlaut-Zoo, Silben klatschen, Reim-Paare, Mengen & Zahlen, Muster,
 * Schwimmt oder sinkt?, Gefühle erkennen).
 *
 * Jedes Spiel liefert nur seine Runden (`makeRound`), der Rest ist hier:
 * Vorlesen per Web Speech API (lokal im Browser), Stern-Fortschritt,
 * Sammel-Leiste, nochmal versuchen, Gewinnbildschirm.
 */

export interface QuizOption {
  /** Inhalt des Knopfs (HTML, z. B. Emoji + Wort) */
  html: string;
  /** Vorlesetext und Bildschirmleser-Beschriftung */
  label: string;
  correct: boolean;
  /** Eigene Rückmeldung für genau diese Antwort (überschreibt round.right/round.wrong) */
  feedback?: string;
}

export interface QuizRound {
  /** Was oben groß gezeigt wird (HTML) */
  stage: string;
  /** Wird zu Beginn der Runde vorgelesen */
  ask: string;
  options: QuizOption[];
  /** Rückmeldung bei richtiger Antwort */
  right: string;
  /** Rückmeldung bei falscher Antwort (Standard: „Probier es nochmal“) */
  wrong?: string;
  /**
   * true (Standard): Bei falscher Antwort wird der Knopf ausgegraut und das Kind probiert weiter.
   * false: Jede Antwort beendet die Runde (z. B. „Schwimmt oder sinkt?“ – erst raten, dann sehen).
   */
  retry?: boolean;
  /** Nach der Antwort auf „Weiter“ warten statt automatisch weiterzugehen */
  waitForNext?: boolean;
  /** Emoji, das bei richtiger Antwort in die Sammel-Leiste wandert */
  reward?: string;
  /** Nach dem Rendern aufgerufen, z. B. um Klicks auf die Bühne anzuhängen */
  mount?: (stage: HTMLElement, api: QuizApi) => void;
  /** Nach der Antwort aufgerufen (Animation, Auflösung), darf ein Promise liefern */
  afterAnswer?: (stage: HTMLElement, correct: boolean, api: QuizApi) => void | Promise<void>;
}

export interface QuizStrings {
  speechLang: string;
  tryAgain: string;
  round: string; // „Runde {n} von {total}“
  win: string; // „Geschafft! Du hast {stars} von {total} Sternen.“
  again: string;
  next: string;
  hear: string;
  sound: string;
  noSpeech: string;
}

export interface QuizApi {
  say: (text: string, opts?: { queue?: boolean; rate?: number }) => Promise<void>;
  level: string;
}

export interface QuizConfig {
  rounds: number;
  strings: QuizStrings;
  makeRound: (index: number, level: string) => QuizRound;
}

export function shuffle<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

/** Zieht Elemente ohne Wiederholung, bis die Liste leer ist, dann von vorn. */
export function deck<T>(list: readonly T[]) {
  let pile: T[] = [];
  return () => {
    if (pile.length === 0) pile = shuffle(list);
    return pile.pop() as T;
  };
}

export function readConfig<T>(root: HTMLElement): T {
  return JSON.parse(root.dataset.config || '{}') as T;
}

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''));
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function createSpeaker(speechLang: string) {
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let enabled = true;

  function voice() {
    const all = synth ? synth.getVoices() : [];
    const base = speechLang.slice(0, 2);
    return all.find((v) => v.lang === speechLang) || all.find((v) => v.lang.startsWith(base));
  }

  function say(text: string, opts: { queue?: boolean; rate?: number } = {}): Promise<void> {
    // Fallback-Dauer, falls der Browser kein onend meldet oder der Ton aus ist
    const estimate = Math.max(900, text.length * 70);
    if (!synth || !enabled || !text) return wait(Math.min(estimate, 1600));
    if (!opts.queue) synth.cancel();
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = speechLang;
      const v = voice();
      if (v) u.voice = v;
      u.rate = opts.rate ?? 0.85;
      u.pitch = 1.1;
      const done = () => resolve();
      u.onend = done;
      u.onerror = done;
      setTimeout(done, estimate * 2 + 1500);
      synth.speak(u);
    });
  }

  return {
    available: Boolean(synth),
    say,
    setEnabled(on: boolean) {
      enabled = on;
      if (!on && synth) synth.cancel();
    },
    get enabled() {
      return enabled;
    },
  };
}

export function runQuiz(root: HTMLElement, config: QuizConfig) {
  const { strings } = config;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector(sel) as T;
  const stageEl = $('[data-stage]');
  const optionsEl = $('[data-options]');
  const promptEl = $('[data-prompt]');
  const feedbackEl = $('[data-feedback]');
  const starsEl = $('[data-stars]');
  const roundEl = $('[data-round]');
  const collectionEl = root.querySelector<HTMLElement>('[data-collection]');
  const playEl = $('[data-play]');
  const winEl = $('[data-win]');
  const winText = $('[data-win-text]');
  const winIcons = $('[data-win-icons]');
  const nextBtn = $<HTMLButtonElement>('[data-next]');
  const hearBtn = $<HTMLButtonElement>('[data-hear]');
  const soundBtn = $<HTMLButtonElement>('[data-sound]');

  const speaker = createSpeaker(strings.speechLang);
  if (!speaker.available) {
    $('[data-nospeech]').hidden = false;
    soundBtn.hidden = true;
    hearBtn.hidden = true;
  }

  let level = root.querySelector<HTMLElement>('[data-level][aria-pressed="true"]')?.dataset.level ?? '';
  let index = 0;
  let stars = 0;
  let firstTry = true;
  let answered = false;
  let round: QuizRound;
  let rewards: string[] = [];
  let token = 0; // verhindert, dass alte Timer eine neue Runde stören

  const api: QuizApi = {
    say: (text, opts) => speaker.say(text, opts),
    get level() {
      return level;
    },
  };

  function renderStars() {
    starsEl.replaceChildren(
      ...Array.from({ length: config.rounds }, () => {
        const s = document.createElement('span');
        s.className = 'qz-star';
        return s;
      }),
    );
  }

  function markStar(i: number, won: boolean) {
    const s = starsEl.children[i] as HTMLElement | undefined;
    if (!s) return;
    s.classList.add(won ? 'is-won' : 'is-done');
    s.textContent = won ? '⭐' : '';
  }

  function renderCollection() {
    if (collectionEl) collectionEl.textContent = rewards.join(' ');
  }

  function showRound() {
    token++;
    answered = false;
    firstTry = true;
    round = config.makeRound(index, level);
    roundEl.textContent = fill(strings.round, { n: index + 1, total: config.rounds });
    stageEl.innerHTML = round.stage;
    feedbackEl.textContent = '';
    feedbackEl.className = 'qz-feedback';
    nextBtn.hidden = true;
    optionsEl.dataset.count = String(round.options.length);
    optionsEl.replaceChildren(
      ...round.options.map((opt) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'qz-option';
        b.innerHTML = opt.html;
        b.setAttribute('aria-label', opt.label);
        b.addEventListener('click', () => choose(b, opt));
        return b;
      }),
    );
    round.mount?.(stageEl, api);
    speaker.say(round.ask);
  }

  async function finishRound(correct: boolean, text: string) {
    answered = true;
    const my = token;
    optionsEl.querySelectorAll('button').forEach((b) => (b.disabled = true));
    markStar(index, correct && firstTry);
    if (correct && firstTry) stars++;
    if (correct && round.reward) {
      rewards.push(round.reward);
      renderCollection();
    }
    feedbackEl.textContent = text;
    feedbackEl.classList.add(correct ? 'is-right' : 'is-info');
    const spoken = speaker.say(text);
    if (round.afterAnswer) await round.afterAnswer(stageEl, correct, api);
    if (my !== token) return;
    if (round.waitForNext) {
      nextBtn.hidden = false;
      nextBtn.focus();
      return;
    }
    await spoken;
    await wait(500);
    if (my === token) advance();
  }

  function choose(btn: HTMLButtonElement, opt: QuizOption) {
    if (answered || btn.disabled) return;
    if (opt.correct) {
      btn.classList.add('is-right');
      finishRound(true, opt.feedback ?? round.right);
      return;
    }
    if (round.retry === false) {
      btn.classList.add('is-chosen');
      finishRound(false, opt.feedback ?? round.wrong ?? strings.tryAgain);
      return;
    }
    firstTry = false;
    btn.classList.add('is-wrong');
    btn.disabled = true;
    const text = opt.feedback ?? round.wrong ?? strings.tryAgain;
    feedbackEl.textContent = text;
    feedbackEl.className = 'qz-feedback is-wrong';
    speaker.say(text);
  }

  function advance() {
    index++;
    if (index >= config.rounds) return win();
    showRound();
  }

  function win() {
    token++;
    playEl.hidden = true;
    winEl.hidden = false;
    const text = fill(strings.win, { stars, total: config.rounds });
    winText.textContent = `🎉 ${text}`;
    winIcons.textContent = rewards.join(' ');
    speaker.say(text);
  }

  function start() {
    index = 0;
    stars = 0;
    rewards = [];
    renderCollection();
    playEl.hidden = false;
    winEl.hidden = true;
    renderStars();
    showRound();
  }

  nextBtn.addEventListener('click', advance);
  hearBtn.addEventListener('click', () => speaker.say(round.ask));
  $('[data-restart]').addEventListener('click', start);
  soundBtn.addEventListener('click', () => {
    speaker.setEnabled(!speaker.enabled);
    soundBtn.setAttribute('aria-pressed', String(speaker.enabled));
    soundBtn.textContent = `${speaker.enabled ? '🔊' : '🔇'} ${strings.sound}`;
  });
  root.querySelectorAll<HTMLElement>('[data-level]').forEach((btn) =>
    btn.addEventListener('click', () => {
      level = btn.dataset.level ?? '';
      root
        .querySelectorAll('[data-level]')
        .forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      start();
    }),
  );

  start();
  return api;
}
