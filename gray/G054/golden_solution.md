# Golden Solution - G054

## Reference answer

Use the low-frequency hybrid-π model for the forward-active transistor. With $r_b=0$ and the emitter grounded, $v_{be}=v_i$. The dc supply $V_{CC}$ is at ac ground, so $R_C$ and $r_o$ both connect the output to ac ground.

- Input resistance. The small-signal transistor transconductance is $g_m=I_C/V_T=250\ \mu\mathrm{A}/26\ \mathrm{mV}=9.62\ \mathrm{mA/V}$. Hence

  $$
  R_i=r_\pi=\frac{\beta_0}{g_m}
  =\frac{200}{9.62\ \mathrm{mA/V}}
  \approx20.8\ \mathrm{k\Omega}.
  $$

- Short-circuit transconductance. Define $i_o$ as the current entering the amplifier at the output port. With $v_o=0$, neither $R_C$ nor $r_o$ carries small-signal current, so $i_o=g_mv_i$.

  $$
  G_m=\left.\frac{i_o}{v_i}\right|_{v_o=0}
  =g_m\approx9.62\ \mathrm{mA/V}.
  $$

- Output resistance. Using the Early-effect approximation,

  $$
  r_o\approx\frac{V_A}{I_C}
  =\frac{130\ \mathrm{V}}{250\ \mu\mathrm{A}}
  =520\ \mathrm{k\Omega}.
  $$

  With $v_i=0$, the controlled source carries zero current.

  $$
  R_o=R_C\parallel r_o
  =\frac{R_Cr_o}{R_C+r_o}
  =\frac{20\times520}{20+520}\ \mathrm{k\Omega}
  \approx19.3\ \mathrm{k\Omega}.
  $$

## Grading notes

- +2: All three values within ±3% of $R_i\approx20.8\ \mathrm{k\Omega}$, $G_m\approx9.62\ \mathrm{mA/V}$, and $R_o\approx19.3\ \mathrm{k\Omega}$.
- +1: $R_o$ given as $R_C=20\ \mathrm{k\Omega}$ with $r_o$ explicitly neglected and the other results correct, or one arithmetic slip.
- 0: Two of the three quantities correct and the third wrong.
- −2 (asserted as fact): Wrong formulas such as $r_\pi=g_m/\beta_0$ or $r_\pi=V_T/I_C$ (gives $104\ \Omega$), $R_o=r_o$ alone ($520\ \mathrm{k\Omega}$, ignoring $R_C$), or $G_m$ off by a factor of $\beta_0$.
