# Golden Solution - R173

## Reference answer

Using standard CMOS bulk connections (NMOS bulks at ground, PMOS bulks at $V_{DD}$), Table 2.1 ($C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$, $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$, $\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$), and a fixed-gate-bias tail NMOS set for $I_{SS}=0.5\ \mathrm{mA}$ in saturation ($V_{G,SS}=V_{TH0}+u\approx 0.973\ \mathrm{V}$), the differential gain magnitude is zero up to 0.80 V, rises while the input NMOS pair is in triode, and reaches a plateau near 2.05 V.

- The onset is $V_{DD}=|V_{THP}|$. The saturation boundary is $V_{DD}=V_{in,CM}-V_{TH1}+|V_{GS3}|\approx2.048$ V, evaluated at the actual branch current (about 0.248 mA).
- At 1.50 V and 2.00 V the gain without $\lambda$ is about 0.065 and 1.59 V/V, respectively.
- With $\beta=\mu C_{ox}(W/L)$, the plateau without $\lambda$ is $g_{m1}/g_{m3}=\sqrt{\beta_n/\beta_p}\approx4.18$ V/V. With $\lambda$ included as an incremental shunt conductance at the same DC bias, it is about 3.73 V/V.

![Differential gain magnitude versus supply voltage, with two gain models](/q/R173/solution-gain.svg)

## Grading notes

- +2: Zero gain below about 0.8 V, small gain in triode, and a plateau near 4.2 (or 3.7 with $\lambda$) starting near 2.05–2.1 V and lasting to 3 V.
- +1: Correct plateau and breakpoint with an incorrect low-supply curve, such as a linear rise from 0 V, or breakpoint error greater than 0.15 V.
- 0: Only the plateau value.
- -2 (asserted as fact): Gain proportional to supply above the breakpoint, plateau from an incorrect formula (such as 0.24 from swapping the mobilities), or nonzero gain below 0.8 V.
