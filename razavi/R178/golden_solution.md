# Golden Solution - R178

## Reference answer

The differential gain magnitude is about $3.57\ \mathrm{V/V}$ with the given $\lambda$ values, or $4.18\ \mathrm{V/V}$ when $\lambda=0$.

- At each output, $I_{D1}=I_{SS}/2=0.5\ \mathrm{mA}$, $I_{D5}=0.8I_{D1}=0.4\ \mathrm{mA}$, and $I_{D3}=I_{D1}-I_{D5}=0.1\ \mathrm{mA}$. The square-law relation $g_m=\sqrt{2\mu C_{ox}(W/L)I_D}$ gives $g_{m1}=3.66\ \mathrm{mS}$ and $g_{m3}=0.876\ \mathrm{mS}$.
- The differential half circuit gives $|A_v|=g_{m1}/(g_{m3}+1/r_{O1}+1/r_{O3}+1/r_{O5})$. From $r_O=1/(\lambda I_D)$, the three resistances are 20, 50 and $12.5\ \mathrm{k}\Omega$, respectively. The gate of $M_5$ is at fixed bias, so its small-signal contribution is $1/r_{O5}$.

## Grading notes

- +2: 4.18 for $\lambda=0$ or about 3.5–3.6 including the output resistances, including $r_{O5}$ (±5%), with $g_{m3}$ evaluated at 0.1 mA.
- +1: Correct structure with one slip, or omits $r_{O5}$ (gain about 3.9).
- 0: Correct formula with a gross numerical error.
- -2 if asserted as fact: Evaluates $g_{m3}$ at 0.5 mA (gain about 1.9), claims a fivefold increase over the plain diode-load gain without justification (gain about 9.3), or treats the current-source transistors as part of the diode load.
