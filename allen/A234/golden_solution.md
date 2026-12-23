# Golden Solution - A234

## Reference answer

Including body effect from Fig. 1(b) ($\eta_i = g_{mbsi}/g_{mi}$ for $i = 2, 3$):

$$
R_{out} \approx \big[(g_{m2}+g_{mbs2})r_{ds1}r_{ds2}\big]\parallel\big[(g_{m3}+g_{mbs3})r_{ds3}r_{ds4}\big] \approx \frac{I_D^{-3/2}}{\dfrac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}} \propto I_D^{-3/2},
$$

$$
A_v \approx -g_{m1}R_{out} \approx -\frac{\sqrt{2K'_1(W/L)_1}\,I_D^{-1}}{\dfrac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}} \propto I_D^{-1},
\qquad
|p_1| \approx \frac{1}{R_{out}C_{out}} \propto I_D^{3/2}.
$$

Neglecting body effect ($\eta_2 = \eta_3 = 0$), the $(1+\eta_2)$ and $(1+\eta_3)$ factors drop out, giving $R_{out} \approx [g_{m2}r_{ds1}r_{ds2}]\parallel[g_{m3}r_{ds3}r_{ds4}]$ and $A_v \approx -\dfrac{\sqrt{2K'_1(W/L)_1}\,I_D^{-1}}{\dfrac{\lambda_1\lambda_2}{\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{\sqrt{2K'_3(W/L)_3}}}$ with the same $I_D$ scalings. (Here $K'_1 = K'_2 = K'_N$ for NMOS M1–M2 and $K'_3 = K'_P$ for PMOS M3.)

- Each cascode branch resistance is $(1+\eta)g_mr_{ds}^2 \propto I_D^{1/2}\cdot I_D^{-2} = I_D^{-3/2}$ (since $\eta = \gamma/(2\sqrt{2|\phi_F|+|V_{SB}|})$ depends only weakly on $I_D$); their parallel combination therefore scales as $I_D^{-3/2}$.
- The voltage gain $-g_{m1}R_{out}$ scales as $I_D^{1/2}\cdot I_D^{-3/2} = I_D^{-1}$, and the dominant output pole scales as $1/(R_{out}C_{out}) \propto I_D^{3/2}$ (so the gain–bandwidth product $|A_v|\cdot|p_1| \approx g_{m1}/C_{out} \propto I_D^{1/2}$).

## Grading notes

+2: $R_{out} \propto I_D^{-3/2}$, gain $\propto I_D^{-1}$ (with a correct gain formula, either retaining body effect $(g_{m2}+g_{mbs2}), (g_{m3}+g_{mbs3})$ / $(1+\eta_2), (1+\eta_3)$ from Fig. 1(b) or neglecting it, in small-signal or device-parameter form with $K'_1 = K'_2 = K'_N$ and $K'_3 = K'_P$), and $|p_1| \propto I_D^{3/2}$. +1: all three proportionalities right but no gain formula, or a minor formula slip (e.g. missing minus sign or a constant factor of $\sqrt{2}$). 0: two of three scalings right; a wrong gain exponent that comes only from an algebra slip while $R_{out} \propto I_D^{-3/2}$, $A_v \approx -g_{m1}R_{out}$ and $|p_1| \propto I_D^{3/2}$ are stated correctly is also 0. −2 (asserted as fact): the simple-cascode scalings ($R_{out} \propto I_D^{-1}$, $|A_v| \propto I_D^{-1/2}$, $|p_1| \propto I_D$) claimed for this circuit, or a gain that increases with $I_D$ from a wrong model (e.g. $g_m$ treated as $\propto I_D$, or the cascode $r_{ds}$ treated as current-independent).
