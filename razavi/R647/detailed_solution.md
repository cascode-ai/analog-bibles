# Detailed solution - R647

**Approach.** Convert the inductor's quality factor into an equivalent parallel resistance $R_P$ across each tank. In steady state the cross-coupled pair switches the whole tail current from side to side, so each tank is driven by a square-wave current between 0 and $I_{SS}$; the tank passes only its fundamental, of amplitude $(2/\pi)I_{SS}$, and converts it to a voltage through $R_P$.

### Step 1 — Equivalent parallel resistance of the tank

At $f = 1$ GHz ($\omega = 2\pi f = 2\pi\times10^9\ \mathrm{rad/s}$), the inductive reactance of a 5 nH inductor is

$$\omega L_P = (2\pi\times10^9\ \mathrm{rad/s})(5\times10^{-9}\ \mathrm{H}) = 10\pi\ \Omega \approx 31.42\ \Omega.$$

There are two closely related ways to interpret the given $L_P = 5$ nH and $Q = 4$:

1. **Parallel-inductance model ($L_P = 5$ nH is already the parallel tank inductance).** By definition of the quality factor of a parallel $L_P$–$R_P$ branch, $Q = R_P/(\omega L_P)$, so

$$R_P = Q\,\omega L_P = 4\times10\pi\ \Omega = 40\pi\ \Omega \approx 125.7\ \Omega \approx 126\ \Omega$$

is exact (the equivalent series branch has $L_S = L_P Q^2/(1 + Q^2) \approx 4.71$ nH and $R_S = R_P/(1 + Q^2) \approx 7.39\ \Omega$).

2. **Series-inductance model (5 nH is the physical series inductance $L_S$).** Then $Q = \omega L_S/R_S$ gives the series loss resistance

$$R_S = \frac{\omega L_S}{Q} = \frac{10\pi\ \Omega}{4} \approx 7.854\ \Omega.$$

Near resonance the series $R_S$–$L_S$ branch converts exactly to $L_{P,eq} = L_S(1 + Q^{-2}) = 5\ \mathrm{nH}\times(17/16) \approx 5.31$ nH in parallel with

$$R_P = R_S(1 + Q^2) = (7.854\ \Omega)(1 + 16) = 42.5\pi\ \Omega \approx 133.5\ \Omega \approx 134\ \Omega,$$

while the standard high-$Q$ approximation ($1 + Q^2 \approx Q^2$) recovers $L_{P,eq} \approx L_S = 5$ nH and $R_P \approx Q^2R_S = Q\,\omega L_S \approx 125.7\ \Omega \approx 126\ \Omega$.

We use $R_P = Q\omega L_P = 40\pi\ \Omega \approx 126\ \Omega$ below and also note the $+6.25\%$ exact series-conversion result ($R_P \approx 133.5\ \Omega$). With only inductor losses considered, $R_P$ is the only loss in each tank.

### Step 2 — Drain currents in steady state

With $I_{D1} + I_{D2} = I_{SS} = 1$ mA, once the oscillation has grown $V_X - V_Y$ steers essentially all of $I_{SS}$ to one transistor each half cycle, so each drain current is approximately a square wave between 0 and $I_{SS}$:

$$I_{D1}(t) \approx \frac{I_{SS}}{2} + \frac{2I_{SS}}{\pi}\left[\cos\omega t - \frac13\cos3\omega t + \frac15\cos5\omega t - \dots\right],$$

with $I_{D2}(t) = I_{SS} - I_{D1}(t)$. The fundamental amplitude is $\frac4\pi\cdot\frac{I_{SS}}{2} = \frac{2}{\pi}I_{SS}$:

$$I_1 = \frac{2}{\pi}(1\ \mathrm{mA}) = 0.637\ \mathrm{mA}.$$

### Step 3 — From current to voltage: the tank as a filter

Each tank is driven by its drain current; the diagram shows one side, with $i_{D1}(t)$ drawn from X, which connects to $V_{DD}$ through $L_P$ and $R_P$ and has the node capacitance (parasitics plus varactor) to ground:

<!-- diagram: diagram-01.cir -->

The dc component ($I_{SS}/2$) flows through the ideal parallel-model inductor with no drop, so X and Y are centred at $V_{DD}$ (even in the physical series-resistance model, the dc drop $(I_{SS}/2)R_S \approx (0.5\ \mathrm{mA})(7.85\ \Omega) \approx 3.9\ \mathrm{mV}$ is negligible compared to $V_{DD}$). At the 1-GHz resonance $L_P$ and the node capacitance cancel and the tank impedance is $R_P$, while at the harmonics the capacitance shunts the current and little voltage develops (at $3\omega$ with $Q = 4$, $|Z(3\omega)|/R_P = [1 + Q^2(3 - 1/3)^2]^{-1/2} \approx 0.093$, so the 3rd-harmonic voltage is only $\frac{1}{3}\times 9.3\% \approx 3.1\%$ of the fundamental). Each node's amplitude is therefore

$$A = I_1R_P = \frac{2}{\pi}I_{SS}(Q\cdot 2\pi f L_P) = 4 I_{SS} Q f L_P = (0.637\ \mathrm{mA})(125.7\ \Omega) = 80.0\ \mathrm{mV},$$

$$V_X(t) \approx V_{DD} - A\cos\omega t, \qquad V_Y(t) \approx V_{DD} + A\cos\omega t .$$

### Step 4 — Single-ended and differential swing

X and Y move in opposite directions:

| Quantity | Amplitude (peak) | Peak-to-peak |
|---|---|---|
| Each node, $V_X$ or $V_Y$ | ≈ 80 mV | ≈ 160 mV |
| Differential, $V_X - V_Y$ | ≈ 160 mV | ≈ 320 mV |

(With the exact series-to-parallel conversion $R_P = 42.5\pi\ \Omega \approx 133.5\ \Omega$, every entry is $17/16 = 1.0625$ times larger, i.e. $+6.25\%$: $85$ mV single-ended amplitude, $170$ mV differential amplitude or single-ended peak-to-peak, and $340$ mV differential peak-to-peak.)

### Step 5 — Plausibility and limitations

- **Why so small?** With $Q = 4$ the tank resistance is only $126\ \Omega$; a higher-$Q$ inductor gives a proportionally larger $R_P$ and swing for the same current.
- **Start-up.** The oscillator needs $g_mR_P \ge 1$, i.e. $g_m \ge 1/(125.7\ \Omega) \approx 7.96$ mS at $I_D = 0.5$ mA per transistor. In square-law saturation this puts an upper bound on the equilibrium overdrive voltage of $(V_{GS} - V_{TH})_{eq} = 2I_D/g_m \le 1\ \mathrm{mA}/7.96\ \mathrm{mS} \approx 0.126$ V (a wide device).
- **Is the switching complete?** Full current steering of a square-law differential pair requires $|V_X - V_Y| \ge \sqrt{2}\,(V_{GS} - V_{TH})_{eq}$. Right at the $g_mR_P = 1$ start-up boundary this threshold is $\sqrt{2}\times 0.126 \approx 0.178$ V ($\approx 0.18$ V), already exceeding the 160-mV differential amplitude. With a practical start-up margin ($g_mR_P \approx 1.5\text{–}2$, i.e. $g_m \approx 12\text{–}16$ mS and $g_m/I_D \approx 24\text{–}32\ \mathrm{V}^{-1}$), the overdrive drops below 0.126 V and the transistors enter moderate/weak inversion, where the differential switching width is still $\sim 4nV_T \approx 0.13$ V (for $n \approx 1.3$)—a substantial fraction of the 160-mV differential peak. Thus the switching is only partial rather than an abrupt square wave, so the actual fundamental current and swing are somewhat smaller than the 80-mV ideal estimate (and varactor and transistor losses reduce them further).

The estimate of about 80 mV per node is thus an upper-end value of the right order.

### Result

$$R_P \approx Q\,\omega L_P = 4\times2\pi(10^9)(5\ \mathrm{nH}) \approx 126\ \Omega,$$

and, with the tail current fully switched, each drain current is a 0-to-1-mA square wave whose fundamental has amplitude $(2/\pi)I_{SS} = 0.64$ mA. The tank converts it to

$$A \approx \frac{2}{\pi}I_{SS}R_P \approx 80\ \mathrm{mV}$$

per node (≈ 160 mV peak-to-peak), sinusoidal around $V_{DD}$. The differential output $V_X - V_Y$ has an amplitude of about $(4/\pi)I_{SS}R_P \approx 160$ mV (≈ 320 mV peak-to-peak).

**Common mistake.** Taking the tank resistance as the series resistance $\omega L_P/Q \approx 7.9\ \Omega$, or as $Q^2\omega L_P$. The loss at resonance is the parallel resistance $R_P = Q\omega L_P \approx 126\ \Omega$.

**Common mistake.** Quoting $I_{SS}R_P \approx 126$ mV as the single-ended amplitude. A current switching between 0 and $I_{SS}$ has a fundamental of only $(2/\pi)I_{SS}$, and only the fundamental develops a voltage across the tank.

**Common mistake.** Leaving the answer ambiguous: the single-ended amplitude (80 mV), the differential amplitude (160 mV) and the peak-to-peak values (160 mV and 320 mV) differ by factors of 2, so the quantity must be labelled.
