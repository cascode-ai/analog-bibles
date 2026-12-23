# Golden Solution - G299

## Reference answer

$R_2 = 100\ \Omega$, $R_1 = 0.1\ \Omega$, $L = 3.18\ \mathrm{mH}$. $|z_o| \approx 0.1\ \Omega$ (specifically $r_o/(1+T_0) = 0.0999\ \Omega$) up to $5\ \mathrm{Hz}$, rises at $+20\ \mathrm{dB/dec}$ between $5\ \mathrm{Hz}$ and $\approx 5.0\ \mathrm{kHz}$, and levels off at $100\ \Omega$ above $\approx 5.0\ \mathrm{kHz}$.

Derivation:
- Loop gain $T(s) = \dfrac{T_0}{1 + s/\omega_p}$ with $T_0 = a_0 f = 1000$ and $\omega_p = 2\pi \times 5\ \mathrm{Hz} = 10\pi\ \mathrm{rad/s} \approx 31.42\ \mathrm{rad/s}$.
- Shunt sampling at the output (ideal feedback network, neglecting feedback-network loading): $z_o(s) = \dfrac{r_o}{1 + T(s)}$, so the output admittance is
$Y_o(s) = \dfrac{1 + T(s)}{r_o} = \dfrac{1}{r_o} + \dfrac{T_0}{r_o(1 + s/\omega_p)} = \dfrac{1}{R_2} + \dfrac{1}{R_1 + sL}$,
which is exactly $R_2$ in parallel with ($R_1$ in series with $L$), with
$R_2 = r_o = 100\ \Omega$, $R_1 = r_o/T_0 = 0.1\ \Omega$, and $L = r_o/(T_0\,\omega_p) = 100/(1000 \times 10\pi) = 3.183\ \mathrm{mH} \approx 3.18\ \mathrm{mH}$.
- Equivalently $z_o(s) = r_o\dfrac{1 + s/\omega_p}{(1+T_0) + s/\omega_p}$: a low-frequency value $R_1 \parallel R_2 = r_o/(1+T_0) = 0.0999\ \Omega \approx 0.1\ \Omega$, a zero at $5\ \mathrm{Hz}$, and a pole at $(1+T_0) \times 5\ \mathrm{Hz} = 5.005\ \mathrm{kHz} \approx 5.0\ \mathrm{kHz}$.
- Values of $|z_o|$ vs. signal frequency $f_\mathrm{s}$: $1\ \mathrm{Hz}$: $0.102\ \Omega$; $5\ \mathrm{Hz}$: $0.141\ \Omega$; $50\ \mathrm{Hz}$: $1.00\ \Omega$; $500\ \mathrm{Hz}$: $9.94\ \Omega$; $1\ \mathrm{kHz}$: $19.6\ \Omega$; $5\ \mathrm{kHz}$: $70.7\ \Omega$; $10\ \mathrm{kHz}$: $89.4\ \Omega$; $100\ \mathrm{kHz}$: $99.9\ \Omega$. The output looks inductive between $5\ \mathrm{Hz}$ and $5\ \mathrm{kHz}$ because the loop gain falls with frequency.

## Grading notes

+2: clear admittance (or impedance) derivation showing the $R_2 \parallel (R_1 + sL)$ equivalence, element values $R_2 = 100\ \Omega$, $R_1 = 0.1\ \Omega$ ($0.0999\ \Omega$ from approximating $R_1 \approx R_1 \parallel R_2$ also accepted), $L \approx 3.18\ \mathrm{mH}$ ($\pm 5\%$, i.e. $3.02\text{--}3.34\ \mathrm{mH}$, covering $3.2\ \mathrm{mH}$), and a log-log sketch from $1\ \mathrm{Hz}$ to $100\ \mathrm{kHz}$ showing the $\approx 0.1\ \Omega$ floor, rise starting at $5\ \mathrm{Hz}$, $+20\ \mathrm{dB/dec}$ slope, and $100\ \Omega$ plateau above $\approx 5.0\ \mathrm{kHz}$. +1: element values correct with one minor omission or imprecision: the "show that" equivalence step is hand-waved or incomplete, the sketch break points or frequency span are slightly off, or the sketch is omitted while the derivation and element values are complete and correct. 0: correct shunt-sampling relation $z_o = r_o/(1+T)$ with partial completion or a calculation slip, such as element values off by an arithmetic or $2\pi$ unit slip (e.g. $L = r_o/(T_0 f_p) = 20\ \mathrm{mH}$), or correct element values with both the equivalence proof and the sketch missing or wrong. −2 (asserted as fact): output impedance multiplied by $(1+T)$ instead of divided, an inductance expression missing the $1/T_0$ scaling (e.g. $L = r_o/\omega_p \approx 3.18\ \mathrm{H}$), or a capacitive output impedance (decreasing with frequency).
