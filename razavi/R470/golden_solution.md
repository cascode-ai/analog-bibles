# Golden Solution - R470

## Reference answer

$$\overline{V_{n,in}^2} = \frac{8kT\gamma\left[(g_{m1} + g_{m3})(g_{m5}R_1)^2 + g_{m1'} + g_{m5} + g_{m7}\right]}{\left(g_{m1}g_{m5}R_1 + g_{m1'}\right)^2} = \frac{16}{3}kT\,\frac{(g_{m1} + g_{m3})(g_{m5}R_1)^2 + g_{m1'} + g_{m5} + g_{m7}}{\left(g_{m1}g_{m5}R_1 + g_{m1'}\right)^2}$$

with $R_1 = r_{O1}\parallel r_{O3}$ and $\gamma = 2/3$.

- **Node convention and transconductance:** label the upper input terminal (gates of $M_1, M_1'$) as $V_{in1}$ ($+v_{in}/2$), the lower input terminal (gates of $M_2, M_2'$) as $V_{in2}$ ($-v_{in}/2$), and the $M_1$/$M_3$ drain ($M_5$ gate) as node X (with the symmetric $M_2$/$M_4$ drain / $M_6$ gate as node Y). Both paths add in phase, giving a half-circuit (and differential) short-circuit transconductance $G_m = i_{sc,out1}/(v_{in}/2) = (i_{sc,out1} - i_{sc,out2})/v_{in} = g_{m1}g_{m5}R_1 + g_{m1'}$.
- **Output noise currents per half:** at $V_{out1}$, $M_5$, $M_7$, and the cross-connected fast-path device $M_2'$ (with $g_{m2'} = g_{m1'}$) inject $4kT\gamma(g_{m5} + g_{m7} + g_{m1'})$ directly; at node X, $M_1$ and $M_3$ inject $4kT\gamma(g_{m1} + g_{m3})$, which reaches $V_{out1}$ with current gain $g_{m5}R_1$ (power factor $(g_{m5}R_1)^2$).
- **Two halves and tail sources:** the two matched halves contribute equal, uncorrelated differential output noise power → factor of $2$ (giving $8kT\gamma = \tfrac{16}{3}kT$); both tail current sources contribute purely common-mode noise, which cancels differentially.
- **Low-frequency limit:** when $g_{m1}g_{m5}R_1 \gg g_{m1'}$, the expression simplifies to $\overline{V_{n,in}^2} \approx 8kT\gamma\left[\dfrac{g_{m1} + g_{m3}}{g_{m1}^2} + \dfrac{g_{m1'} + g_{m5} + g_{m7}}{(g_{m1}g_{m5}R_1)^2}\right]$ (with $\gamma = 2/3$, i.e., $8kT\gamma = \tfrac{16}{3}kT$).

## Grading notes

+2: the full expression (or an equivalent form, whether kept in terms of $8kT\gamma$ with $\gamma = 2/3$ or substituted as $\frac{16}{3}kT$, and whether written with $g_{m1'}$ or $g_{m2'}$) with all contributors ($M_1$, $M_3$ through the slow path; $M_5$, $M_7$, $M_1'$ or $M_2'$ at the output) referred through $G_m = g_{m1}g_{m5}R_1 + g_{m1'}$ and $R_1 = r_{O1}\parallel r_{O3}$, with the factor of 2 for both halves (and tail sources recognized as common-mode / non-contributing). +1: correct overall structure with one minor contributor omitted (e.g., $M_7$), the factor of 2 missing, or $g_{m1'}$ dropped from $G_m$ via the low-frequency approximation $g_{m1}g_{m5}R_1 \gg g_{m1'}$ without first giving the exact $G_m$ while still retaining the output-stage/fast-path noise terms. 0: only the first-stage noise terms with $G_m$ taken as $g_{m1}g_{m5}R_1$ and no fast-path or output-stage noise consideration. -2 (asserted as fact): the fast-path transconductance subtracted instead of added, the tail current sources counted as differential noise contributors, or output noise referred with a wrong gain (e.g., dividing all output noise by $g_{m1'}^2$ only).
