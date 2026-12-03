# Golden Solution - R206

## Reference answer

$$
A_v=-\frac{g_{m1}}{g_{m5}-g_{m3}},\qquad
A_v\big|_{W_3/W_5=0.8}=-5\frac{g_{m1}}{g_{m5}}.
$$

- In the differential half circuit, the diode contributes $+g_{m5}$ and the cross-coupled gate contributes $-g_{m3}$.
- At the symmetric bias, $M_3$ and $M_5$ have the same overdrive. With equal lengths, $g_m=\mu_p C_{ox}(W/L)V_{ov}$ gives $g_{m3}/g_{m5}=0.8$.

## Grading notes

- +2: Correct general gain and $-5g_{m1}/g_{m5}$ for the width ratio, or the equivalent device-parameter result. Magnitude accepted.
- +1: Correct general gain and current ratio of 0.8, with a slip in the final factor, for example using $g_m\propto\sqrt W$ to obtain $g_{m3}\approx0.89g_{m5}$ and a factor near 9.
- 0: Correct general expression only.
- -2 if asserted as fact: Uses $g_{m1}/(g_{m5}+g_{m3})$, uses $g_{m1}/g_{m5}$ by ignoring the cross-coupled pair, or claims latching at this width ratio.
