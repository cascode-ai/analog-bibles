# Golden Solution - A076

## Reference answer

Both changes require a wider (longer) $\phi_1$ pulse.

- While $\phi_1$ is high ($5\ \mathrm{V}$), M1 operates in the nonsaturation region and charges $C_1$ toward $2.0\ \mathrm{V}$ with worst-case ON resistance $r_{ON} = L/[K'W(V_{GS} - V_T)]$ (at $V_{GS} = 3.0\ \mathrm{V}$ near the end of charging) and time constant $\tau = r_{ON}C_1$. Settling to a given accuracy (e.g., 99%) needs a fixed number of time constants ($\approx 4.6\tau$).
- For a switch kept at minimum channel length $L$, reducing the size of M1 means reducing $W$, which raises $r_{ON} \propto L/W$ (increasing $L$ instead would enlarge M1 and add channel charge, worsening feedthrough). Increasing $C_1$ raises $\tau$ directly. In both cases the required pulse width scales as $C_1 L/W$: halving $W$ or doubling $C_1$ doubles it.
- Charge feedthrough decreases as $W$ shrinks or $C_1$ grows (scaling roughly as $(W\cdot\mathrm{CGDO} + WLC_{ox}/2)/C_1$ in the fast-edge limit, and with a $\sqrt{W/C_1}$ channel-charge term plus a $(W\cdot\mathrm{CGDO})/C_1$ overlap term in the slow-edge regime), so the gain in accuracy is paid for in speed (longer $\phi_1$ pulse and lower maximum clock rate).

## Grading notes

+2: both changes lengthen the required $\phi_1$ high time because $\tau = r_{ON}C_1$ increases (smaller $W$ at fixed $L$ raises $r_{ON} \propto L/W$, and larger $C_1$ raises $\tau$ directly), with that reasoning. +1: correct conclusion with the reasoning given for only one of the two changes. 0: reasoning about $\tau$ correct but no clear statement of the effect on the pulse width. −2 (asserted as fact): the pulse can be shortened, or the pulse width is unaffected.
