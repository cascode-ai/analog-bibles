# Detailed solution - A427

The offset source sits in series with the noninverting input, so the inverting input is held at $V_{OS}$ instead of ground. This changes the current in every closed input resistor and also lifts the output by $V_{OS}$. Writing KCL at the inverting node gives the output for any code; the result is an offset plus a gain error, both caused by $V_{OS}$.

### Step 1 — KCL at the inverting input

With an otherwise ideal op amp operating in its linear feedback region, $v_- = v_+ = V_{OS}$. A closed switch $b_i = 1$ drives $(V_{REF} - V_{OS})/R_{i+1}$ into the inverting node, whereas an open switch $b_i = 0$ disconnects its branch and carries zero current. Since the ideal op amp draws no input current, all of this sum flows through $R_0$:

$$
\frac{V_{OS} - v_{out}}{R_0} = (V_{REF} - V_{OS})\sum_{i=0}^{3}\frac{b_i}{R_{i+1}} .
$$

With $R_0 = R$ and $R_{i+1} = 2^{i+1}R$, multiplying the sum by $R_0$ yields the normalized digital code fraction

$$
D = \frac{b_0}{2} + \frac{b_1}{4} + \frac{b_2}{8} + \frac{b_3}{16} = \frac{k}{16}\qquad (k = 0,\ldots,15),
$$

so

$$
v_{out} = V_{OS} - D\,(V_{REF} - V_{OS}) = -D\,V_{REF} + (1 + D)\,V_{OS}.
$$

The second form shows that $V_{OS}$ is amplified by the noise gain $1 + R_0\sum_{i=0}^{3} b_i/R_{i+1} = 1 + D$, which depends on which switches are closed (i.e., on the digital input code $D$).

### Step 2 — Numerical characteristic

Substituting $V_{OS} = 0.0645\,V_{REF}$ gives

$$
\frac{v_{out}}{V_{REF}} = 0.0645 - 0.9355\,\frac{k}{16}.
$$

| Code | 0000 | 0001 | 0100 | 1000 | 1100 | 1111 |
|---|---|---|---|---|---|---|
| $v_{out}/V_{REF}$ | +0.0645 | +0.0060 | −0.1694 | −0.4033 | −0.6371 | −0.8125 |
| Ideal | 0 | −0.0625 | −0.25 | −0.5 | −0.75 | −0.9375 |
| Error (LSB) | +1.03 | +1.10 | +1.29 | +1.55 | +1.81 | +2.00 |

The error row reports $v_{out} - v_{out,\mathrm{ideal}} = (1 + D)V_{OS}$ in units of $\mathrm{LSB} = V_{REF}/16$. Using unrounded values, code 1000 gives $v_{out}/V_{REF} = -0.40325$ and code 1111 gives $-0.81253$.

![4-bit DAC staircase with VOS = 0.0645 VREF compared with the ideal staircase](/q/A427/solution-curves.svg)

### Step 3 — Interpretation

The transfer curve is still a uniform, monotonic staircase, with:

- **Offset**: at code 0000 the output starts at $+0.0645\,V_{REF}$ ($+1.032\ \mathrm{LSB} \approx +1\ \mathrm{LSB}$), on the opposite side of zero from the negative ideal signal (code 0001 remains slightly positive at $+0.0060\,V_{REF}$);
- **Gain error**: every code step is $-0.9355\ \mathrm{LSB}$ instead of $-1\ \mathrm{LSB}$, so the gain is scaled by $1 - V_{OS}/V_{REF} = 0.9355$ (a gain error of $-6.45\%$, close to $-1/16$);
- **Linear total error**: the total error grows linearly from $+1.032\ \mathrm{LSB}$ at 0000 to $+1.9995\ \mathrm{LSB} \approx +2.00\ \mathrm{LSB}$ at 1111, where $(31/16)V_{OS} = 0.12497\,V_{REF} \approx 0.125\,V_{REF}$ (exact $2\ \mathrm{LSB}$ when $V_{OS} = \frac{2}{31}V_{REF} \approx 0.06452\,V_{REF}$).

Because the error $(1 + D)V_{OS}$ is affine in $D$, no nonlinearity is introduced; the op-amp input offset voltage manifests as a combination of offset error and gain error rather than a pure offset.
