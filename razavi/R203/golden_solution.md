# Golden Solution - R203

## Reference answer

Assuming a symmetric circuit ($M_1 = M_2$, $M_3 = M_4$, $M_5 = M_6$, equal $R_D$), standard CMOS bulk connections (NMOS bulks at ground, PMOS bulks at $V_{DD}$), differential input $V_{in} = V_{in1} - V_{in2}$, and output polarity $V_{out} = V_{left} - V_{right}$ (drain of $M_5$ minus drain of $M_6$):

$$
R_S=r_{O1}\parallel r_{O3},\qquad
R_{cas}=r_{O5}+[1+(g_{m5}+g_{mb5})r_{O5}]R_S.
$$

$$
A_v=\frac{V_{out}}{V_{in1}-V_{in2}}=g_{m1}\left(1-\frac{r_{O5}}{R_{cas}}\right)
(R_D\parallel R_{cas})>0.
$$

- $M_1$ drives the right cascode $M_6$. Raising $V_{in1}$ lowers the right output and raises the left output under differential drive, giving $A_v > 0$ for $V_{out} = V_{left} - V_{right}$ (or $-A_v$ if $V_{out} = V_{right} - V_{left}$ is chosen).
- If $[g_{m5}+g_{mb5}+1/r_{O5}]R_S\gg1$, then $A_v\approx+g_{m1}(R_D\parallel R_{cas})$. If body effect is neglected ($\gamma = 0$), set $g_{mb5} = 0$.

## Grading notes

- +2: Correct gain magnitude $g_{m1}(R_D\parallel R_{cas})$ under the stated approximation or the exact form, with $r_{O1}\parallel r_{O3}$ at the cascode source and a sign consistent with the stated output polarity (positive for $V_{out}=V_{left}-V_{right}$, or negative if $V_{out}=V_{right}-V_{left}$ is explicitly defined). Setting $g_{mb5}=0$ also receives full credit if $\gamma=0$ (no body effect) is explicitly stated.
- +1: Omits $g_{mb5}$ without stating $\gamma=0$, leaves the sign/polarity unaddressed, or approximates $R_{cas}$ by $g_{m5}r_{O5}(r_{O1}\parallel r_{O3})$ when $R_D$ dominates.
- 0: Correct structure but omits $r_{O3}$ or $r_{O1}$ from $R_{cas}$.
- -2 if asserted as fact: Gives an inverting gain of magnitude $g_{m1}R_D$ by overlooking the crossed connections and cascode, treats $M_3$ or $M_4$ as diode-connected signal-path devices, or misreads the PMOS input as NMOS / misreads the crossed connections so the resulting sign contradicts the stated output polarity.
