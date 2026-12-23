# Golden Solution - A553

## Reference answer

$f_B \approx 32.7\ \mathrm{kHz}$ (oversampling ratio $M \approx 153$).

- $|NTF_Q| = (2\sin(\pi f/f_s))^2$; in-band noise $n_0^2 = \dfrac{\Delta^2}{12}\dfrac{2}{f_s}\int_0^{f_B}16\sin^4\dfrac{\pi f}{f_s}\,df \approx \dfrac{\Delta^2}{12}\dfrac{\pi^4}{5}\left(\dfrac{2f_B}{f_s}\right)^5$.
- Requirement $n_0^2 \le \Delta^2/(12\cdot 2^{32})$: $(2f_B/f_s)^5 \le 5/(\pi^4 2^{32}) = 1.195\times10^{-11}$.
- So $2f_B/f_s \le 6.539\times10^{-3}$ ($M \ge 152.9 \approx 153$) and $f_B \le 32.7\ \mathrm{kHz}$ ($32.7\times10^3\ \mathrm{Hz}$).

## Grading notes

+2: $f_B \approx 32.7\ \mathrm{kHz}$ ($\pm 5\%$), equivalently $M \approx 153$, from the second-order in-band noise and the stated criterion. +1: within $\pm 15\%$ through an approximation slip. 0: $M \approx 153$ correct but $f_B$ taken as $f_s/M$ ($\approx 65.4\ \mathrm{kHz}$), correct integration with a different noise criterion than stated (e.g., rms noise $\le \Delta/2^{16}$ gives $\approx 53.7\ \mathrm{kHz}$), or correct integration and 16-bit criterion applied to a carried-over third-order NTF $(1 - z^{-1})^3$ (giving $M \approx 48.0$, $f_B \approx 104\ \mathrm{kHz}$), with reasoning shown. −2 (asserted as fact): the given NTF read as $(1 - z^{-1})^{-2}$ (noise amplified at low frequency) and a bandwidth derived from it, or a first-order noise formula applied to this second-order modulator (giving $f_B \approx 2.07\ \mathrm{kHz}$).
