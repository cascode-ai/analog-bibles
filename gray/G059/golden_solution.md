# Golden Solution - G059

## Reference answer

$$
R_o=r_o.
$$

Setting the ideal input voltage source to zero grounds the emitter for small signals, so $v_e=0$ and the controlled current $g_m v_e$ is zero. With $R_C$ open, a collector test voltage $v_x$ drives current $i_x$ only through $r_o$ to the grounded emitter. Thus $i_x=v_x/r_o$ and $R_o=v_x/i_x=r_o$.

## Grading notes

- $+2$ points for $R_o=r_o$ with the explanation that the emitter is at AC ground and therefore $g_m v_e=0$.
- $+1$ point for the correct result with a weak or partly incorrect justification.
- $0$ points for correctly reasoning that $v_e=0$ but giving an incorrect final resistance combination, such as $r_o\parallel r_e$.
- $-2$ points for asserting that $R_o=\beta_0r_o$, $R_o=r_o(1+g_mr_e)$, $R_o=\infty$, or $R_o=r_e$.
