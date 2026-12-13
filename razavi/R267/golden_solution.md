# Golden Solution - R267

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ and $v_T(s)=0.7+0.45(\sqrt{0.9+s}-\sqrt{0.9})$, with voltages in V. Use grounded bulks and retain body effect. For the sketch use $\lambda\approx0$; finite channel-length modulation changes the currents and timing.

At $t = 0^+$, $M_1$ (source at 0 V) copies $I_{REF}$: $V_X = V_b - V_{GS3}(I_{REF})$ and $V_Y = V_{DD} - R_1I_{REF}$. The current then charges $C_1$, $M_1$'s source rises toward $V_{GS2} - V_{TH1}$, and its current dies out (≈ $I_{REF}/(1+t/\tau)^2$, $\tau = 2C_1/\sqrt{2\beta I_{REF}}$, ignoring body effect). Consequently $V_Y$ rises back toward $V_{DD}$ and $V_X$ rises toward $V_b - V_{TH3}(V_X)$, both quickly at first and then slowly.

- $V_{GS3} = V_{TH3}(V_{SB} = V_X) + \sqrt{2I_{D}/\beta}$ shrinks to $V_{TH3}$ as the current vanishes, so $V_X$ increases by slightly less than $\sqrt{2I_{REF}/\beta}$: $\Delta V_X = \sqrt{2I_{REF}/\beta} - [V_{TH3}(V_{X,\infty}) - V_{TH3}(V_{X,0})]$, since the higher $V_X$ raises $V_{TH3}$ through body effect.
- The final source voltage of $M_1$ is $V_{GS2} - V_{TH1}(V_{S1})$, a little below the overdrive of $M_2$ because of body effect.

Both devices start in saturation and retain headroom in the plotted example. With body effect, the X and Y gaps from their limits decay as 1/t and 1/t² respectively.

Check $V_X\ge V_G-v_T(0)$ and $V_Y\ge V_b-v_T(V_X)$ initially, with $V_G=V_{GS2}$. If headroom fails, use the branch currents in the actual operating regions.

![X and Y waveforms for the numerical example](/q/R267/solution-waveforms.svg)

## Grading notes

+2: both rising waveforms, initial and final levels, and capacitor charging with adequate headroom. +1: correct trends with one missing final level. 0: Y correct but X treated as constant. −2: assert falling Y, X falling to zero, or indefinite reference current under these branch conditions.
