/* =========================================
   THE IRON QUIZ v2 — ENHANCED AUDIO ENGINE
   ========================================= */
const AudioEngine = (() => {
    let ctx = null;
    function getCtx() {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        return ctx;
    }
    function tone(freq, type, dur, vol = 0.2, delay = 0) {
        if (!settings.sound) return;
        try {
            const c = getCtx(), o = c.createOscillator(), g = c.createGain();
            o.type = type; o.frequency.value = freq;
            const t = c.currentTime + delay;
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(vol, t + 0.01);
            g.gain.exponentialRampToValueAtTime(0.001, t + dur);
            o.connect(g); g.connect(c.destination);
            o.start(t); o.stop(t + dur);
        } catch(e) {}
    }
    function chord(freqs, type, dur, vol) {
        freqs.forEach(f => tone(f, type, dur, vol));
    }
    return {
        correct() {
            // Triumphant rising arpeggio
            tone(523, 'sine', 0.12, 0.2);
            tone(659, 'sine', 0.12, 0.2, 0.08);
            tone(784, 'sine', 0.18, 0.25, 0.16);
            tone(1047, 'sine', 0.3, 0.15, 0.24);
        },
        wrong() {
            // Dissonant minor
            tone(220, 'sawtooth', 0.25, 0.12);
            tone(208, 'sawtooth', 0.3, 0.1, 0.1);
            tone(185, 'square', 0.4, 0.06, 0.2);
        },
        tick() {
            tone(1200, 'sine', 0.03, 0.06);
        },
        tickUrgent() {
            tone(1600, 'square', 0.04, 0.1);
            tone(800, 'square', 0.04, 0.06, 0.05);
        },
        click() {
            tone(800, 'sine', 0.04, 0.08);
        },
        navigate() {
            tone(600, 'sine', 0.06, 0.1);
            tone(900, 'sine', 0.08, 0.08, 0.05);
        },
        start() {
            // Epic horn-like start
            chord([262, 330, 392], 'sawtooth', 0.5, 0.08);
            tone(523, 'sine', 0.4, 0.15, 0.3);
        },
        fanfare() {
            // Victory fanfare
            [523, 659, 784, 1047].forEach((f, i) => tone(f, 'sine', 0.3, 0.18, i * 0.12));
            setTimeout(() => chord([523, 659, 784], 'sine', 0.6, 0.1), 600);
        },
        defeat() {
            // Somber descend
            [392, 330, 262, 196].forEach((f, i) => tone(f, 'sine', 0.4, 0.12, i * 0.2));
        },
        timeup() {
            tone(400, 'square', 0.15, 0.12);
            tone(300, 'square', 0.15, 0.1, 0.12);
            tone(200, 'square', 0.3, 0.08, 0.24);
        },
        streak() {
            // Rapid ascending sparkle
            [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 'sine', 0.08, 0.1, i * 0.04));
        },
        ambient() {
            // Low ambient drone (subtle)
            tone(65, 'sine', 2, 0.03);
            tone(98, 'sine', 2, 0.02, 0.5);
        }
    };
})();
