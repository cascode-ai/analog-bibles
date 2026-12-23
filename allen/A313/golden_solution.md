# Golden Solution - A313

## Reference answer

$$\frac{v_{out}}{v_{in}} = \frac{g_{m1}g_{m4}}{g_{m2}g_{m4} + (g_{m2} + g_{ds1} + g_{ds2})(g_{m3} + g_{ds3} + g_{ds4})} \approx \frac{g_{m1}g_{m4}}{g_{m2}(g_{m3}+g_{m4})}$$

This is a positive (non-inverting) gain (the approximation holds for $g_{m2} \gg g_{ds1} + g_{ds2}$ and $g_{m3} \gg g_{ds3} + g_{ds4}$); if $g_{m3} = g_{m4}$, it reduces to $\approx g_{m1}/(2g_{m2})$.

![Low-frequency small-signal equivalent circuit of the MOS output stage (all devices saturated, bulk effects neglected)](/q/A313/solution-01.svg)

Model ($V_{DD}$ and $V_{SS}$ at ac ground, bulk effects neglected so $g_{mb2} = 0$, $g_{dsi} = 1/r_{dsi}$): two signal nodes — node X (drain of M1, source of M2, gate of M4) and the output node $v_{out}$. M2 is an n-channel source follower (drain at $V_{DD}$, gate at $v_{out}$, source at X) loaded by M1; M4 is a common-source device loaded by diode-connected p-channel M3 (total conductance $g_{m3} + g_{ds3}$ to ac ground).
- KCL at X: $g_{m2}(v_{out} - v_x) - g_{ds2}v_x = g_{m1}v_{in} + g_{ds1}v_x \;\Rightarrow\; v_x(g_{m2} + g_{ds1} + g_{ds2}) = g_{m2}v_{out} - g_{m1}v_{in}$.
- KCL at the output: $-(g_{m3} + g_{ds3})v_{out} = g_{m4}v_x + g_{ds4}v_{out} \;\Rightarrow\; v_x = -\dfrac{g_{m3}+g_{ds3}+g_{ds4}}{g_{m4}}\,v_{out}$.
- Eliminating $v_x$ gives the result. Physically, a rise in $v_{in}$ pulls X down, so M4 conducts less and $v_{out}$ rises; M2 feeds $v_{out}$ back to X (negative feedback), setting the low gain. The same follows from the large-signal relations ($I_1 = I_2$, $I_3 = I_4$).

## Grading notes

+2: a correct low-frequency small-signal model (with M2 correctly treated as an n-channel source follower from $v_{out}$ to node X and M3 as a diode-connected p-channel load $g_{m3} + g_{ds3}$) and a gain expression equivalent to the reference (the $g_{ds}$ terms may be dropped where they add to $g_m$ terms) with a positive sign. +1: correct small-signal model and structure with a sign slip in one term or one $g_{ds}$ term misplaced so the final form is still $\approx g_{m1}g_{m4}/[g_{m2}(g_{m3}+g_{m4})]$; or a fully correct gain derivation whose small-signal model drawing/specification is omitted or incomplete. 0: correct small-signal model and node equations but not solved, or solved with an algebra slip that changes the form. −2 (asserted as fact): M2 treated as a p-channel mirror device, giving $-g_{m1}g_{m4}/[g_{m2}g_{m4} - (g_{m3}+g_{ds3}+g_{ds4})(g_{ds1}+g_{ds2})]$ or $\approx -g_{m1}/g_{m2}$; an inverting gain coming from a wrong small-signal model or circuit reading; or the gain taken as $-g_{m1}/(g_{ds1}+g_{ds2})$ times a second-stage gain without the feedback through M2. A negative sign or extra term that arises only from an algebra slip after correct node equations is the 0 case, not −2.
