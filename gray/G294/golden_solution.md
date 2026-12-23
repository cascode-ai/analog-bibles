# Golden Solution - G294

## Reference answer

$|p_D| \approx 600\ \mathrm{Hz}$ ($\approx 598\ \mathrm{Hz}$ for exact $45^\circ$ PM); bandwidth $\approx 300\ \mathrm{kHz}$ nominally (unity-loop-gain crossover at $\approx 235\ \mathrm{kHz}$; closed-loop $-3\ \mathrm{dB}$ frequency $\approx 400\ \mathrm{kHz}$).

- Closed-loop gain $20\ \mathrm{dB}$ ($A_0 = 10$): $f = (a_0/A_0 - 1)/a_0 = 499/5000 = 0.0998$, low-frequency loop gain $T_0 = a_0 f = 499$ ($\approx 500$).
- Asymptotic design rule: the loop gain must fall at $-20\ \mathrm{dB/dec}$ from $499$ to unity at $|p_1| = 300\ \mathrm{kHz}$, giving $|p_D| = 300\ \mathrm{kHz}/499 = 601.2\ \mathrm{Hz} \approx 600\ \mathrm{Hz}$.
- Exact check: with $|p_D| = 601.2\ \mathrm{Hz}$, crossover is $f_c \approx 235\ \mathrm{kHz}$ with $\mathrm{PM} \approx 44.9^\circ \approx 45^\circ$; solving the exact four-pole loop gain for $\mathrm{PM} = 45.0^\circ$ gives $|p_D| = 598.4\ \mathrm{Hz} \approx 598\ \mathrm{Hz}$ at $f_c \approx 234\ \mathrm{kHz}$ (approximating the dominant-pole phase as $-90^\circ$ gives $\approx 595\ \mathrm{Hz}$).
- Bandwidth: set by the same $300\ \mathrm{kHz}$ pole as for unity gain (nominally $300\ \mathrm{kHz}$, unity loop gain at $\approx 235\ \mathrm{kHz}$, closed-loop $-3\ \mathrm{dB}$ at $\approx 400\ \mathrm{kHz}$ with $\approx 2.4\ \mathrm{dB}$ peaking), i.e. ten times the $\approx 30\ \mathrm{kHz}$ nominal bandwidth that a unity-gain-compensated amplifier ($|p_D| = 60\ \mathrm{Hz}$) would give at a gain of 10.

## Grading notes

+2: $|p_D| \approx 600\ \mathrm{Hz}$ (accept 580–610 Hz; using $T_0 = 500$ is fine) and bandwidth $\approx 300\ \mathrm{kHz}$ nominal (or 230–240 kHz unity-loop-gain frequency, or $\approx 400\ \mathrm{kHz}$ closed-loop $-3\ \mathrm{dB}$), meaning stated. +1: correct pole with the bandwidth missing or vague. 0: right method, arithmetic slip. −2 (asserted as fact): $|p_D| = 60\ \mathrm{Hz}$ (unity-gain value reused), a pole placed for crossover at $2\ \mathrm{MHz}$, or the bandwidth claimed to be $\approx 30\ \mathrm{kHz}$.
