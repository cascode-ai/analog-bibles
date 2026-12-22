# Golden Solution - G069

## Reference answer

With $i_o$ defined as the small-signal current from the output node into the short, $G_m=i_o/v_i=g_{m1}g_{m2}r_{o1}\approx +97.2\ \mathrm{mA/V}$.

- At the drain of $M_1$ (the gate of $M_2$), the gate draws no DC current, so $I_{D1}=I_2=100\ \mu\mathrm A$. At the output, $I_{D2}=I_1-I_{D1}=100\ \mu\mathrm A$.
- In the stated active region, the square law gives $g_{mi}=\sqrt{2k'_i(W_i/L_{\mathrm{eff}})I_{Di}}$. With $W_1/L_{\mathrm{eff}}=250$ and $W_2/L_{\mathrm{eff}}\approx83.3$, the results are $g_{m1}=1.803\ \mathrm{mA/V}$ and $g_{m2}=1.798\ \mathrm{mA/V}$. For $M_1$, $\lambda_p=(0.04\ \mu\mathrm{m/V})/(0.12\ \mu\mathrm m)\approx0.333\ \mathrm{V^{-1}}$, so $r_{o1}=1/(\lambda_p I_{D1})=30\ \mathrm{k\Omega}$.
- With $v_o=0$ and body effect ignored, the source of $M_1$ is at AC ground. The ideal $I_2$ and the gate of $M_2$ draw no small-signal current, so KCL at their common node with the drain of $M_1$ gives $v_2/r_{o1}+g_{m1}v_i=0$. The source of $M_2$ is grounded, so its drain-current change is $g_{m2}v_2$ because the voltage across $r_{o2}$ has zero small-signal change. The ideal $I_1$ and the $M_1$ branch also have zero small-signal current. Output-node KCL gives $i_o=-g_{m2}v_2=g_{m1}g_{m2}r_{o1}v_i$.

## Grading notes

- +2 for obtaining $|G_m|\approx97\ \mathrm{mA/V}$ (90–103 mA/V) from $g_{m1}g_{m2}r_{o1}$ with correct $g_{m1}$, $g_{m2}$, and $r_{o1}$. Either sign is accepted if the current direction is clear.
- +1 for the correct expression with one error in a numerical value based on $L_{\mathrm{eff}}$, such as using $L_{\mathrm{drwn}}$ to calculate $\lambda$.
- 0 for the correct expression $g_{m1}g_{m2}r_{o1}$ with no numerical result or an incorrect result due to several errors.
- −2 for asserting $G_m=g_{m1}$ or $g_{m1}+g_{mb1}$ (simple follower), $G_m=g_{m2}$, or a result in which the inclusion of $r_{o2}$ or $1/(g_{m1}r_{o1})$ changes the result by more than 10%.
