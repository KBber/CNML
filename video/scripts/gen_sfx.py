"""Generate synchronized broadcast-grade instrumental BGM + SFX track for CNML DeepSeek-V4.1-Flash-1214 Promo v2.

Pure Python standard library (wave, math, struct, os).
Output: public/audio/sfx-track.wav (44100 Hz, stereo, 16-bit PCM, 21.00s / 630 frames @ 30fps).

Musical arrangement (120 BPM, Key of D minor / F major, pure instrumental):
- Bar 0 (0.0-2.0s, Intro): Dm9 atmospheric swell; groove enters right after f24 (0.80s) score-slam.
- Bars 1-3 (2.0-8.0s, Intro -> Rank Climb): Bbmaj7 -> Fmaj7 -> C6/9 warm pad + 8th-note bass pulse + airy bell arpeggio.
- Bars 4-7 (8.0-16.0s, 2.5D Page -> Top 15 -> Benchmarks): Dm9 -> Bbmaj7 -> Fmaj7 -> C6/9 full keynote groove with soft kick & brushed hat.
- Bars 8-10.5 (16.0-21.0s, Outro): Percussion drops at 16.85s (f505); resolves on warm Bbmaj7 -> Fmaj9 pad + chime tail fading cleanly to 0 before 21.0s.
"""
import math
import os
import struct
import wave

SAMPLE_RATE = 44100
FPS = 30
TOTAL_FRAMES = 630
NUM_SAMPLES = int(TOTAL_FRAMES / FPS * SAMPLE_RATE)

# Separate buses for clean envelope ducking & balanced mix
SFX_L = [0.0] * NUM_SAMPLES
SFX_R = [0.0] * NUM_SAMPLES
BGM_L = [0.0] * NUM_SAMPLES
BGM_R = [0.0] * NUM_SAMPLES

TWO_PI = 2.0 * math.pi


def frame_to_sample(frame: float) -> int:
    return int(round((frame / FPS) * SAMPLE_RATE))


def add_sfx_sample(idx: int, left: float, right: float) -> None:
    if 0 <= idx < NUM_SAMPLES:
        SFX_L[idx] += left
        SFX_R[idx] += right


def add_bgm_sample(idx: int, left: float, right: float) -> None:
    if 0 <= idx < NUM_SAMPLES:
        BGM_L[idx] += left
        BGM_R[idx] += right


# ---------------------------------------------------------------------------
# Synced UI & Hero SFX
# ---------------------------------------------------------------------------

def add_slam_impact(frame: float, gain: float = 0.56) -> None:
    """Deep clean sub-bass impact + crisp crown harmonic shimmer."""
    start = frame_to_sample(frame)
    dur = int(0.68 * SAMPLE_RATE)
    for n in range(dur):
        t = n / SAMPLE_RATE
        phase = TWO_PI * (42.0 * t + (78.0 / 24.0) * (1.0 - math.exp(-t * 24.0)))
        sub = math.sin(phase) * math.exp(-t * 6.5)
        attack = math.sin(TWO_PI * 240.0 * t) * math.exp(-t * 52.0) * 0.45
        shimmer = (
            math.sin(TWO_PI * 1046.5 * t) * 0.14
            + math.sin(TWO_PI * 1567.98 * t) * 0.10
        ) * math.exp(-t * 9.0)
        env_in = 1.0 if t >= 0.004 else t / 0.004
        val = (sub + attack + shimmer) * env_in * gain
        add_sfx_sample(start + n, val, val)


def add_whoosh(frame: float, duration_sec: float = 0.34, gain: float = 0.16, pan: float = 0.0) -> None:
    """Smooth filtered tonal-air whoosh."""
    start = frame_to_sample(frame)
    dur = int(duration_sec * SAMPLE_RATE)
    l_gain = gain * (1.0 - max(0.0, pan) * 0.35)
    r_gain = gain * (1.0 - max(0.0, -pan) * 0.35)
    for n in range(dur):
        u = n / dur
        t = n / SAMPLE_RATE
        env = math.sin(math.pi * u) ** 1.6
        base_f = 180.0 + 280.0 * math.sin(math.pi * u)
        tone = (
            math.sin(TWO_PI * base_f * t) * 0.55
            + math.sin(TWO_PI * (base_f * 1.498) * t) * 0.25
            + math.sin(TWO_PI * (base_f * 2.13) * t) * 0.12
        )
        val = tone * env
        add_sfx_sample(start + n, val * l_gain, val * r_gain)


def add_ui_tick(frame: float, pitch: float = 880.0, gain: float = 0.17, pan: float = 0.0) -> None:
    """Crisp minimal glass tick for benchmark bars & milestone overtakes."""
    start = frame_to_sample(frame)
    dur = int(0.16 * SAMPLE_RATE)
    l_gain = gain * (1.0 - max(0.0, pan) * 0.3)
    r_gain = gain * (1.0 - max(0.0, -pan) * 0.3)
    for n in range(dur):
        t = n / SAMPLE_RATE
        env = (1.0 if t >= 0.002 else t / 0.002) * math.exp(-t * 28.0)
        sig = (
            math.sin(TWO_PI * pitch * t) * 0.72
            + math.sin(TWO_PI * pitch * 2.0 * t) * 0.28
        ) * env
        add_sfx_sample(start + n, sig * l_gain, sig * r_gain)


def add_chime_chord(frame: float, freqs: list[float], duration_sec: float = 1.1, gain: float = 0.17) -> None:
    """Warm crystalline chord lock for key reveals & outro."""
    start = frame_to_sample(frame)
    dur = int(duration_sec * SAMPLE_RATE)
    tail_samples = 0.14 * SAMPLE_RATE
    for n in range(dur):
        t = n / SAMPLE_RATE
        env_in = 1.0 if t >= 0.03 else t / 0.03
        env_out = math.exp(-t * (2.5 / duration_sec))
        tail = 1.0 if (dur - n) >= tail_samples else max(0.0, (dur - n) / tail_samples)
        env = env_in * env_out * tail
        l_acc = 0.0
        r_acc = 0.0
        n_f = len(freqs)
        for i, f in enumerate(freqs):
            detune = 1.0012 if i % 2 == 0 else 0.9988
            l_acc += math.sin(TWO_PI * f * t) / n_f
            r_acc += math.sin(TWO_PI * (f * detune) * t) / n_f
        add_sfx_sample(start + n, l_acc * env * gain, r_acc * env * gain)


# ---------------------------------------------------------------------------
# Pure Instrumental BGM Instruments (120 BPM keynote style)
# ---------------------------------------------------------------------------

def add_pad_chord(start_sec: float, dur_sec: float, freqs: list[float], gain: float = 0.17) -> None:
    """Warm band-limited analog-style stereo pad with gentle crossfade envelope."""
    s0 = int(round(start_sec * SAMPLE_RATE))
    dur = int(round(dur_sec * SAMPLE_RATE))
    fade_in = int(0.32 * SAMPLE_RATE)
    fade_out = int(0.42 * SAMPLE_RATE)
    inv_n = 1.0 / len(freqs)
    for n in range(dur):
        t = n / SAMPLE_RATE
        env = 1.0
        if n < fade_in:
            env *= 0.5 - 0.5 * math.cos(math.pi * n / fade_in)
        if dur - n < fade_out:
            rem = max(0, dur - n)
            env *= 0.5 - 0.5 * math.cos(math.pi * rem / fade_out)

        # Gentle breathing LFO
        breath = 0.92 + 0.08 * math.sin(TWO_PI * 0.45 * t)
        l_acc = 0.0
        r_acc = 0.0
        for i, f in enumerate(freqs):
            # Warm fundamental + subtle 2nd harmonic + ultra-soft 3rd
            det_l = 1.0 + (0.0016 if i % 2 == 0 else -0.0014)
            det_r = 1.0 - (0.0016 if i % 2 == 0 else -0.0014)
            ph_l = TWO_PI * f * det_l * t
            ph_r = TWO_PI * f * det_r * t
            l_acc += (math.sin(ph_l) + 0.18 * math.sin(2.0 * ph_l) + 0.04 * math.sin(3.0 * ph_l)) * inv_n
            r_acc += (math.sin(ph_r) + 0.18 * math.sin(2.0 * ph_r) + 0.04 * math.sin(3.0 * ph_r)) * inv_n
        amp = env * breath * gain
        add_bgm_sample(s0 + n, l_acc * amp, r_acc * amp)


def add_bass_pluck(start_sec: float, freq: float, dur_sec: float = 0.24, gain: float = 0.24) -> None:
    """Clean muted warm synth-bass pulse (band-limited 1st/2nd/3rd harmonics)."""
    s0 = int(round(start_sec * SAMPLE_RATE))
    dur = int(round(dur_sec * SAMPLE_RATE))
    atk = 0.006 * SAMPLE_RATE
    for n in range(dur):
        t = n / SAMPLE_RATE
        env_a = 1.0 if n >= atk else n / atk
        env_d = math.exp(-t * 9.5)
        tail = 1.0 if (dur - n) > 400 else max(0.0, (dur - n) / 400.0)
        # Filter decay: upper harmonics fade faster than fundamental
        bright = math.exp(-t * 18.0)
        sig = (
            math.sin(TWO_PI * freq * t) * 0.78
            + math.sin(TWO_PI * (freq * 2.0) * t) * (0.28 * bright)
            + math.sin(TWO_PI * (freq * 3.0) * t) * (0.09 * bright * bright)
        )
        val = sig * env_a * env_d * tail * gain
        add_bgm_sample(s0 + n, val, val)


def add_bell_pluck(start_sec: float, freq: float, dur_sec: float = 0.45, gain: float = 0.11, pan: float = 0.0) -> None:
    """Airy modern marimba/bell pluck for arpeggio & melody motif."""
    s0 = int(round(start_sec * SAMPLE_RATE))
    dur = int(round(dur_sec * SAMPLE_RATE))
    atk = 0.004 * SAMPLE_RATE
    l_g = gain * (1.0 - max(0.0, pan) * 0.45)
    r_g = gain * (1.0 - max(0.0, -pan) * 0.45)
    for n in range(dur):
        t = n / SAMPLE_RATE
        env_a = 1.0 if n >= atk else n / atk
        env_d = math.exp(-t * 7.8)
        tail = 1.0 if (dur - n) > 400 else max(0.0, (dur - n) / 400.0)
        sig = (
            math.sin(TWO_PI * freq * t) * 0.74
            + math.sin(TWO_PI * (freq * 2.0) * t) * (0.22 * math.exp(-t * 14.0))
            + math.sin(TWO_PI * (freq * 3.0) * t) * (0.06 * math.exp(-t * 24.0))
        ) * env_a * env_d * tail
        add_bgm_sample(s0 + n, sig * l_g, sig * r_g)


def add_soft_kick(start_sec: float, gain: float = 0.24) -> None:
    """Tight, non-boomy electronic soft kick for forward momentum."""
    s0 = int(round(start_sec * SAMPLE_RATE))
    dur = int(0.18 * SAMPLE_RATE)
    for n in range(dur):
        t = n / SAMPLE_RATE
        phase = TWO_PI * (48.0 * t + (64.0 / 34.0) * (1.0 - math.exp(-t * 34.0)))
        env = (1.0 if t >= 0.002 else t / 0.002) * math.exp(-t * 17.0)
        click = math.sin(TWO_PI * 190.0 * t) * math.exp(-t * 75.0) * 0.22
        val = (math.sin(phase) * env + click) * gain
        add_bgm_sample(s0 + n, val, val)


def add_brush_hat(start_sec: float, gain: float = 0.045, pan: float = 0.15) -> None:
    """Ultra-soft deterministic high-hat tick for crisp 8th/offbeat groove."""
    s0 = int(round(start_sec * SAMPLE_RATE))
    dur = int(0.045 * SAMPLE_RATE)
    state = (s0 * 1103515245 + 12345) & 0x7FFFFFFF
    l_g = gain * (1.0 - max(0.0, pan) * 0.4)
    r_g = gain * (1.0 - max(0.0, -pan) * 0.4)
    prev = 0.0
    for n in range(dur):
        state = (state * 1103515245 + 12345) & 0x7FFFFFFF
        white = (state / 1073741824.0) - 1.0
        # Simple 1-pole high-pass feel so only crisp air stays
        hp = white - prev
        prev = white * 0.85
        t = n / SAMPLE_RATE
        env = math.exp(-t * 95.0)
        val = hp * env * 0.5
        add_bgm_sample(s0 + n, val * l_g, val * r_g)


def build_instrumental_bgm() -> None:
    """Compose 21.0s (120 BPM, 10.5 bars) warm modern tech-keynote instrumental BGM."""
    # Chord table: (start_bar, dur_bars, bass_hz, pad_freqs, arp_freqs)
    progression = [
        # Bar 0 (0.0 - 2.0s): Intro Dm9 swell
        (0, 2.0, 73.42, [146.83, 220.00, 261.63, 329.63, 349.23], [293.66, 349.23, 440.00, 523.25]),
        # Bar 1 (2.0 - 4.0s): Bbmaj7
        (1, 2.0, 58.27, [116.54, 174.61, 220.00, 293.66, 349.23], [233.08, 293.66, 349.23, 440.00]),
        # Bar 2 (4.0 - 6.0s): Fmaj7
        (2, 2.0, 87.31, [174.61, 261.63, 329.63, 440.00], [261.63, 349.23, 440.00, 523.25]),
        # Bar 3 (6.0 - 8.0s): C6/9
        (3, 2.0, 65.41, [130.81, 196.00, 293.66, 329.63, 440.00], [261.63, 329.63, 392.00, 587.33]),
        # Bar 4 (8.0 - 10.0s): Dm9 (full groove)
        (4, 2.0, 73.42, [146.83, 220.00, 261.63, 329.63, 349.23], [293.66, 349.23, 440.00, 659.25]),
        # Bar 5 (10.0 - 12.0s): Bbmaj7
        (5, 2.0, 58.27, [116.54, 174.61, 220.00, 293.66, 349.23], [233.08, 293.66, 349.23, 523.25]),
        # Bar 6 (12.0 - 14.0s): Fmaj7
        (6, 2.0, 87.31, [174.61, 261.63, 329.63, 440.00], [261.63, 349.23, 440.00, 659.25]),
        # Bar 7 (14.0 - 16.0s): C6/9
        (7, 2.0, 65.41, [130.81, 196.00, 293.66, 329.63, 440.00], [293.66, 392.00, 440.00, 587.33]),
        # Bar 8 (16.0 - 18.0s): Bbmaj7 (outro wind-down)
        (8, 2.2, 58.27, [116.54, 174.61, 220.00, 293.66, 349.23], [233.08, 349.23, 440.00, 587.33]),
        # Bar 9..10.5 (18.0 - 20.95s): Fmaj9 resolution
        (9, 2.95, 87.31, [174.61, 261.63, 392.00, 440.00, 659.25], [349.23, 440.00, 523.25, 659.25]),
    ]

    bar_len = 2.0  # 120 BPM, 4 beats/bar
    step = 0.25    # 8th note = 0.25s

    for bar_idx, dur_bars_sec, bass_hz, pad_freqs, arp_freqs in progression:
        t0 = bar_idx * bar_len
        pad_gain = 0.14 if bar_idx == 0 else (0.19 if 4 <= bar_idx <= 7 else 0.17)
        add_pad_chord(t0, dur_bars_sec, pad_freqs, gain=pad_gain)

        # Sub-bass 8th-note pulse: enters at bar 0 beat 2 (1.0s, right after f24 slam), fades out before bar 9
        if bar_idx <= 8:
            for eighth in range(8):
                t_hit = t0 + eighth * step
                if t_hit < 0.85 or t_hit >= 16.85:
                    continue
                accent = 1.0 if eighth in (0, 3, 6) else 0.68
                add_bass_pluck(t_hit, bass_hz, dur_sec=0.22, gain=0.23 * accent)

        # Gentle airy bell arpeggio pattern
        arp_pattern = [0, 1, 2, 3, 2, 1, 3, 2]
        for eighth in range(8):
            t_arp = t0 + eighth * step
            if t_arp < 1.0 or t_arp > 19.6:
                continue
            # Keep Bar 0 & Outro sparser and dreamy
            if (bar_idx == 0 or bar_idx >= 8) and eighth % 2 == 1:
                continue
            note_hz = arp_freqs[arp_pattern[eighth]]
            pan = -0.35 if eighth % 2 == 0 else 0.35
            amp = 0.105 if 4 <= bar_idx <= 7 else 0.085
            add_bell_pluck(t_arp, note_hz, dur_sec=0.52 if bar_idx >= 8 else 0.38, gain=amp, pan=pan)

        # Uplifting minimalist melody highlights on bars 2..7
        if 2 <= bar_idx <= 7:
            melody_notes = [
                (0.0, arp_freqs[-1] * 2.0 if bar_idx % 2 == 0 else arp_freqs[-1]),
                (0.75, arp_freqs[2] * 1.5),
                (1.5, arp_freqs[-1]),
            ]
            for offset, m_hz in melody_notes:
                if 260.0 <= m_hz <= 1050.0:
                    add_bell_pluck(t0 + offset, m_hz, dur_sec=0.65, gain=0.075, pan=0.12)

        # Percussion: enters cleanly from t = 2.0s (Bar 1) through 16.85s (end of Bar 8 beat 2)
        if 1 <= bar_idx <= 8:
            for beat in range(4):
                t_b = t0 + beat * 0.5
                if t_b >= 16.85:
                    continue
                # Soft kick on beats 0 & 2 (plus light syncopated push on beat 3.5 in bars 4..7)
                if beat in (0, 2):
                    kick_g = 0.25 if 4 <= bar_idx <= 7 else 0.19
                    add_soft_kick(t_b, gain=kick_g)
                if 4 <= bar_idx <= 7 and beat == 3:
                    add_soft_kick(t_b + 0.25, gain=0.14)
                # Brushed offbeat shaker/hat
                if t_b + 0.25 < 16.85:
                    hat_g = 0.055 if 4 <= bar_idx <= 7 else 0.036
                    add_brush_hat(t_b + 0.25, gain=hat_g, pan=0.22 if beat % 2 == 0 else -0.22)

    # Smooth global BGM fade-in (0..0.35s) and clean outro fade-out (19.6s..20.92s)
    fi_end = int(0.35 * SAMPLE_RATE)
    fo_start = int(19.6 * SAMPLE_RATE)
    fo_end = int(20.92 * SAMPLE_RATE)
    for i in range(NUM_SAMPLES):
        gain = 1.0
        if i < fi_end:
            gain = i / fi_end
        elif i >= fo_end:
            gain = 0.0
        elif i > fo_start:
            u = (i - fo_start) / (fo_end - fo_start)
            gain = 0.5 * (1.0 + math.cos(math.pi * u))
        BGM_L[i] *= gain
        BGM_R[i] *= gain


def compute_bgm_duck(idx: int) -> float:
    """Gentle sidechain-style dip during major SFX slams (f24 & f203) so hits stay crisp."""
    t = idx / SAMPLE_RATE
    duck = 1.0
    for hit_frame, dip, width in [(24, 0.42, 0.35), (203, 0.30, 0.32)]:
        dt = t - (hit_frame / FPS)
        if 0.0 <= dt < width:
            duck -= dip * math.exp(-dt * 11.0)
        elif -0.03 <= dt < 0.0:
            duck -= dip * ((dt + 0.03) / 0.03)
    return max(0.45, duck)


def main() -> None:
    # 1. Pure instrumental BGM bed
    build_instrumental_bgm()

    # 2. Frame-synced SFX layer
    add_whoosh(14, duration_sec=0.22, gain=0.14)
    add_slam_impact(24, gain=0.58)
    add_ui_tick(36, pitch=1046.5, gain=0.12)

    add_whoosh(108, duration_sec=0.35, gain=0.16, pan=-0.2)
    add_ui_tick(145, pitch=740.0, gain=0.14, pan=0.1)
    add_ui_tick(162, pitch=830.6, gain=0.15, pan=0.15)
    add_ui_tick(178, pitch=932.3, gain=0.18, pan=0.2)
    add_slam_impact(203, gain=0.38)
    add_chime_chord(203, [523.25, 659.25, 783.99, 1046.5], duration_sec=1.05, gain=0.18)

    add_whoosh(246, duration_sec=0.36, gain=0.18, pan=0.3)
    add_whoosh(312, duration_sec=0.30, gain=0.13, pan=-0.15)
    add_ui_tick(334, pitch=783.99, gain=0.10)
    add_chime_chord(346, [587.33, 783.99, 1174.66], duration_sec=0.9, gain=0.16)

    add_whoosh(389, duration_sec=0.34, gain=0.15)
    for idx, f in enumerate([402, 409, 416, 423, 430]):
        add_ui_tick(f, pitch=700.0 + idx * 85.0, gain=0.14, pan=-0.2 + idx * 0.1)

    add_whoosh(507, duration_sec=0.38, gain=0.16)
    add_chime_chord(520, [261.63, 392.00, 493.88, 587.33, 659.25], duration_sec=2.9, gain=0.20)

    # 3. Mix BGM + SFX with gentle ducking & soft tanh mastering limiter
    out_path = os.path.join(
        os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
        "public",
        "audio",
        "sfx-track.wav",
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    mixed_l = [0.0] * NUM_SAMPLES
    mixed_r = [0.0] * NUM_SAMPLES
    peak = 1e-6
    for i in range(NUM_SAMPLES):
        d = compute_bgm_duck(i)
        vl = BGM_L[i] * d * 1.45 + SFX_L[i]
        vr = BGM_R[i] * d * 1.45 + SFX_R[i]
        mixed_l[i] = vl
        mixed_r[i] = vr
        av = abs(vl) if abs(vl) > abs(vr) else abs(vr)
        if av > peak:
            peak = av

    # Soft ceiling target ~ -1.5 dBFS while keeping comfortable broadcast loudness
    gain_master = min(1.5, 0.90 / peak)

    with wave.open(out_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames_bytes = bytearray(NUM_SAMPLES * 4)
        for i in range(NUM_SAMPLES):
            lv = int(max(-32767, min(32767, math.tanh(mixed_l[i] * gain_master) * 32000)))
            rv = int(max(-32767, min(32767, math.tanh(mixed_r[i] * gain_master) * 32000)))
            struct.pack_into("<hh", frames_bytes, i * 4, lv, rv)
        wf.writeframes(frames_bytes)

    print(
        f"Generated {out_path} ({NUM_SAMPLES} samples, {NUM_SAMPLES / SAMPLE_RATE:.2f}s, "
        f"raw_peak={peak:.3f}, gain_master={gain_master:.3f})"
    )


if __name__ == "__main__":
    main()
