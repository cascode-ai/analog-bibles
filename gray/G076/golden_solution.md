# Golden Solution - G076

## Reference answer

For forward-active transistors with uniformly doped bases, the usual short-base model gives

$$
I_S=\frac{qAD_nn_i^2}{N_AW_B}\propto\frac{1}{W_B}.
$$

The two transistors share an emitter node. With equal collector resistors, zero differential output requires $I_{C1}=I_{C2}$. Using $I_C=I_S\exp(V_{BE}/V_T)$ and defining the offset as $V_{OS}=V_{i1}-V_{i2}$ at balance, we obtain

$$
V_{OS}=V_{BE1}-V_{BE2}
=V_T\ln\frac{I_{S2}}{I_{S1}}
=V_T\ln\frac{W_{B1}}{W_{B2}}.
$$

For a small relative base-width mismatch $|\Delta W_B|/W_B$,

$$
|V_{OS}|\approx V_T\frac{|\Delta W_B|}{W_B}
=(26\ \mathrm{mV})(0.1)=2.6\ \mathrm{mV}.
$$

If the wider base is exactly 1.1 times the narrower one, the exact magnitude is $V_T\ln 1.1\approx 2.5$ mV. The transistor with the wider base has the smaller $I_S$ and requires the larger input voltage. As $R_{\text{TAIL}}\to\infty$, the ideal tail current source still supplies the bias current. The offset expression is independent of the tail current in this model.

## Grading notes

- +2 — 2.4–2.7 mV with the reasoning $I_S\propto 1/W_B$ and $V_{OS}=V_T\ln(I_{S2}/I_{S1})$ (or its linearization).
- +1 — Correct magnitude with a sign/direction slip or a thin justification.
- 0 — Correct relation but an arithmetic slip giving a wrong value.
- −2 — Asserting 26 mV (missing the 0.1), an offset proportional to $(\Delta W_B/W_B)^2$, $I_S\propto W_B$ to claim a different magnitude, or an offset computed from $\beta$ mismatch or the tail resistance.