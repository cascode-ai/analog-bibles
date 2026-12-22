# Golden Solution - G058

## Reference answer

$$
R_o=\frac{r_\pi}{r_e}(r_o+r_e)
   =(\beta_0+1)(r_o+r_e)
   =(\beta_0+1)r_o+r_\pi.
$$

With $r_o\gg r_e$, $R_o\approx(\beta_0+1)r_o$. With $\beta_0\gg1$ as well, $R_o\approx\beta_0r_o$.

For the small-signal test, open the ideal input current source and $R_C$, and neglect $r_b$ and $r_\mu$. The base is grounded, $r_e$ connects the emitter to ground, and $r_o$ connects the emitter to the collector. Apply $v_x$ at the collector, let $i_x$ enter the collector from the test source, and measure $v_e$ at the emitter relative to ground. In Fig. 2 the controlled source points from ground to the collector. The emitter and collector node equations give

$$
\frac{v_x-v_e}{r_o}=\frac{v_e}{r_e},
\qquad
i_x=\frac{v_x-v_e}{r_o}-g_mv_e
   =v_e\left(\frac{1}{r_e}-g_m\right)
   =\frac{v_e}{r_\pi}.
$$

The last equality uses $r_e=\alpha_0/g_m$, $\alpha_0=\beta_0/(\beta_0+1)$, and $r_\pi=\beta_0/g_m$. Since $v_x=v_e(1+r_o/r_e)$ and $r_\pi/r_e=\beta_0+1$, the ratio $v_x/i_x$ gives the result above.

## Grading notes

- +2 for $R_o=(\beta_0+1)(r_o+r_e)$ or an equivalent exact form, or for deriving $R_o\approx(\beta_0+1)r_o\approx\beta_0 r_o$ correctly under the stated approximation conditions.
- +1 for the correct result with an intermediate sign slip, or for giving only $R_o\approx\beta_0r_o$ with a brief but valid argument.
- 0 for a correct setup with the input current source opened and the emitter connected through $r_e$ to ground and through $r_o$ to the collector, with the algebra left incomplete.
- −2 for asserting $R_o=r_o$, $R_o=\infty$, $R_o=r_o(1+g_mr_e)\approx2r_o$, or a result of the form $R_o=g_mr_or_e$ from misconnecting the model.
