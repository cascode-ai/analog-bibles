# Golden Solution - A263

## Reference answer

Analyze the first stage with a differential input $v_{in} = v_{g2} - v_{g1}$ (treating the common-source node of M1–M2 as ac ground, with matched pairs $g_{m2} = g_{m1}$ and $g_{m4} = g_{m3}$, so the input devices carry $\mp g_{m1}v_{in}/2$), retaining the total capacitance $C_3$ at the mirror node and omitting the second-stage/$C_c$ loading at $V_{o1}$ (which sets the dominant pole $p_1$ rather than the mirror doublet):

- **Mirror node and first-stage transfer function:** M1's current change injects $g_{m1}v_{in}/2$ into the mirror-node admittance $g_{m3} + g_{ds1} + g_{ds3} + sC_3$, producing $v_3 = \dfrac{g_{m1}v_{in}/2}{g_{m3} + g_{ds1} + g_{ds3} + sC_3}$. M4 mirrors this as $-g_{m4}v_3$ ($g_{m4} = g_{m3}$) into the first-stage output node $V_{o1}$, adding constructively with M2's current $-g_{m1}v_{in}/2$ across the output conductance $g_{ds2} + g_{ds4}$:

  $$\dfrac{V_{o1}(s)}{V_{in}(s)} = \dfrac{-g_{m1}}{2(g_{ds2} + g_{ds4})}\left[\dfrac{g_{m3}}{g_{m3} + g_{ds1} + g_{ds3} + sC_3} + 1\right] \approx \dfrac{-g_{m1}}{2(g_{ds2} + g_{ds4})}\cdot\dfrac{sC_3 + 2g_{m3}}{sC_3 + g_{m3}}$$

  (using $g_{m3} \gg g_{ds1} + g_{ds3}$; equivalently, the same pole–zero doublet appears in the first-stage short-circuit transconductance $I_{o1}(s)/V_{in}(s)$). Thus the current mirror introduces a pole $p_3 \approx -g_{m3}/C_3$ and a zero $z_3 \approx -2g_{m3}/C_3 = 2p_3$, where the zero partly offsets the pole's phase lag.
- **Mirror-node capacitance:** $C_3$ is dominated by the gate–source capacitances of the two matched mirror transistors ($C_{gd3}$ is shorted by the diode connection, and overlap and drain–bulk junction capacitances of M1, M3, and M4 are neglected):

  $$C_3 \approx C_{gs3} + C_{gs4} = 2C_{gs3}, \qquad C_{gs3} = C_{gs4} \approx \frac{2}{3}W_3L_3C_{ox} \approx 0.67W_3L_3C_{ox}$$

  in saturation, so $2C_{gs3} \approx \frac{4}{3}W_3L_3C_{ox} \approx 1.33W_3L_3C_{ox}$ and $|p_3| = \dfrac{g_{m3}}{2C_{gs3}}$.
- **Non-dominant design criterion:** To prevent the pole–zero doublet from degrading the phase margin, place $|p_3|$ at least a decade above the unity-gain bandwidth $GB = g_{m1}/C_c$ (at $\omega = GB$ with $|p_3| > 10\,GB$, the net doublet phase lag is less than $\arctan 0.1 - \arctan 0.05 \approx 2.85^\circ$):

  $$|p_3| = \dfrac{g_{m3}}{2C_{gs3}} > 10\,GB, \qquad \text{i.e.,} \qquad \dfrac{\sqrt{2K'_P(W_3/L_3)I_3}}{1.33W_3L_3C_{ox}} > 10\,\dfrac{g_{m1}}{C_c},$$

  where $K'_P = \mu_p C_{ox}$, $S_3 = W_3/L_3$, and $I_3 = I_5/2$ is the dc drain current of M3.

## Grading notes

- +2: derives (or correctly obtains from the small-signal input-stage model) the mirror pole $p_3 \approx -g_{m3}/C_3$ with the accompanying zero at $z_3 \approx 2p_3$, identifies $C_3 \approx C_{gs3} + C_{gs4} = 2C_{gs3}$ with $C_{gs3} = C_{gs4} \approx \frac{2}{3}W_3L_3C_{ox} \approx 0.67W_3L_3C_{ox}$, and imposes $|p_3| > 10\,GB$ with $GB = g_{m1}/C_c$.
- +1: pole and capacitance are right, but the accompanying zero is not mentioned, or the $10\,GB$ criterion is not motivated.
- 0: only gives the pole expression $g_{m3}/C$ with a wrong or unexplained capacitance.
- −2 (asserted as fact): claims the mirror pole is $g_{m1}/C_3$ or $1/(r_{ds3}C_3)$, omits $C_{gs4}$ (obtaining $|p_3| = g_{m3}/C_{gs3}$), or asserts $C_{gs} = WLC_{ox}$ in saturation to produce the factor of 2.
