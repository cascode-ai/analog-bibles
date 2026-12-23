# Golden Solution - A470

## Reference answer

$\frac{480}{31}R \le R_9 \le \frac{480}{29}R$, or approximately $15.48R \le R_9 \le 16.55R$ (nominal $16R$, about $-3.2\%/+3.4\%$).

Derivation ($1\,\mathrm{LSB} = V_{REF}/256$):
- Let $m = 8b_0 + 4b_1 + 2b_2 + b_3$ and $n = 8b_4 + 4b_5 + 2b_6 + b_7$ (each $0\text{–}15$). With $R_{10} = R$, the three inverting stages give $v_{out} = V_{REF}\left[\frac{m}{16} + \frac{R}{R_9}\cdot\frac{n}{16}\right]$, compared with $v_{out,ideal} = V_{REF}\left[\frac{m}{16} + \frac{n}{256}\right]$.
- $\mathrm{INL} = \frac{v_{out} - v_{out,ideal}}{V_{REF}/256} = 16n\frac{R}{R_9} - n = n\left(\frac{16R}{R_9} - 1\right)\,\mathrm{LSB}$, independent of $m$ and largest in magnitude at $n = 15$ (all four LSBs equal to 1).
- $15\left|\frac{16R}{R_9} - 1\right| \le 0.5 \;\Longrightarrow\; \frac{29}{30} \le \frac{16R}{R_9} \le \frac{31}{30} \;\Longrightarrow\; \frac{480}{31}R \le R_9 \le \frac{480}{29}R$.

## Grading notes

+2: exact range $\frac{480}{31}R \le R_9 \le \frac{480}{29}R$ or decimal range $15.48R$ to $16.55R$ ($\pm 0.01R$, which also covers inward rounding $15.49R$ to $16.55R$), with the worst case at all four LSBs equal to 1 ($n = 15$). +1: right method and worst-case code ($n = 15$) with a small arithmetic slip, only one bound correct, or using the first-order linearized approximation $R_9 \approx 16R(1 \pm 1/30)$ giving $15.47R$ to $16.53R$. 0: right INL expression but worst case taken at the wrong code (e.g., $n = 16$, giving $\pm 0.5/16$ relative error and $15.52R$ to $16.52R$; or $n = 8$, giving $15.06R$ to $17.07R$) yielding noticeably different bounds. −2 (asserted as fact): a range around $R$ or $R/16$ (role confusion between $R_9$ and $R_{10}$ or inverted gain ratio), applying the $\pm 0.5\,\mathrm{LSB}$ limit to a single bit $n = 1$ ($\pm 50\%$ relative error, $10.67R$ to $32R$), or using the 4-bit subDAC LSB ($V_{REF}/16$) instead of the 8-bit LSB ($V_{REF}/256$) (giving $10.43R$ to $34.29R$).
