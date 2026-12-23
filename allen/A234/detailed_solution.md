# Detailed solution - A234

Both halves of this stage are cascodes carrying the same dc drain current $I_D$, so the output resistance is the parallel combination of two cascode resistances of the form $(g_m+g_{mbs})r_{ds}^2$. Derive $R_{out}$, the voltage gain $A_v = -G_m R_{out} \approx -g_{m1}R_{out}$, and the dominant output pole $|p_1| \approx 1/(R_{out}C_{out})$ from the small-signal model in Fig. 1(b), then substitute the strong-inversion saturation relations $g_m \approx \sqrt{2K'(W/L)I_D} \propto I_D^{1/2}$ and $g_{ds} = 1/r_{ds} \approx \lambda I_D \propto I_D$ (for $\lambda V_{DS} \ll 1$) at fixed $W/L$.

### Step 1 — Output resistance

With $v_{in} = 0$, apply a test current $i_x$ (with node voltage $v_x$) into the drain of M2 (`D2`) looking down into the lower cascode branch in Fig. 1(b). Since all of $i_x$ exits `D1 = S2` through $r_{ds1}$ to ground, $v_1 = i_x r_{ds1}$. Writing KCL at `D2` gives

$$
i_x = \frac{v_x - v_1}{r_{ds2}} - (g_{m2}+g_{mbs2})v_1 \implies v_x = \big[r_{ds1}+r_{ds2}+(g_{m2}+g_{mbs2})r_{ds1}r_{ds2}\big]i_x,
$$

so

$$
R_{down} = r_{ds1}+r_{ds2}+(g_{m2}+g_{mbs2})r_{ds1}r_{ds2}.
$$

By identical small-signal topology looking into the drain of M3 (`D3`) in the upper p-channel cascode branch (replacing M1, M2, $v_1$ by M4, M3, $v_4$),

$$
R_{up} = r_{ds3}+r_{ds4}+(g_{m3}+g_{mbs3})r_{ds3}r_{ds4}.
$$

In strong-inversion saturation where $(g_{m2}+g_{mbs2})r_{ds1},\,(g_{m2}+g_{mbs2})r_{ds2} \gg 1$ and $(g_{m3}+g_{mbs3})r_{ds3},\,(g_{m3}+g_{mbs3})r_{ds4} \gg 1$, the $g_mr_{ds}^2$ product terms dominate. Writing $g_{mbsi} = \eta_i g_{mi}$ with $\eta_i = \gamma_i/(2\sqrt{2|\phi_F|+|V_{SBi}|})$ ($i = 2, 3$),

$$
R_{down} \approx (g_{m2}+g_{mbs2})r_{ds1}r_{ds2} = (1+\eta_2)g_{m2}r_{ds1}r_{ds2},
$$

$$
R_{up} \approx (g_{m3}+g_{mbs3})r_{ds3}r_{ds4} = (1+\eta_3)g_{m3}r_{ds3}r_{ds4},
$$

$$
R_{out} = R_{down}\parallel R_{up} \approx \big[(1+\eta_2)g_{m2}r_{ds1}r_{ds2}\big]\parallel\big[(1+\eta_3)g_{m3}r_{ds3}r_{ds4}\big].
$$

Because $|V_{SB2}|$ and $|V_{SB3}|$ enter $\eta_2$ and $\eta_3$ only inside $\sqrt{2|\phi_F|+|V_{SB}|}$, the factors $1+\eta_2$ and $1+\eta_3$ depend only very weakly on $I_D$ and act as nearly constant prefactors that do not change the $I_D$ scaling exponent. Neglecting body effect simply sets $\eta_2 = \eta_3 = 0$.

### Step 2 — Current dependence of the output resistance

All four transistors are connected in series and share the same dc drain current $I_D$. Under strong-inversion saturation (with $\lambda V_{DS} \ll 1$), $g_{mi} \approx \sqrt{2K'_i(W/L)_i I_D}$ (where $K'_1 = K'_2 = K'_N$ for NMOS M1–M2 and $K'_3 = K'_P$ for PMOS M3) and $r_{dsi} = 1/g_{dsi} \approx 1/(\lambda_i I_D)$. Thus

$$
R_{down} \approx (1+\eta_2)\frac{\sqrt{2K'_2(W/L)_2 I_D}}{\lambda_1\lambda_2 I_D^2} = \frac{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}{\lambda_1\lambda_2}\,I_D^{-3/2},
$$

and analogously for $R_{up}$. Adding the two branch conductances $1/R_{down} + 1/R_{up}$ gives

$$
R_{out} \approx \frac{I_D^{-3/2}}{\dfrac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}}\ \propto\ I_D^{-3/2}.
$$

If body effect is neglected ($\eta_2 = \eta_3 = 0$), this reduces to $R_{out} \approx I_D^{-3/2}\Big/\!\left[\dfrac{\lambda_1\lambda_2}{\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{\sqrt{2K'_3(W/L)_3}}\right] \propto I_D^{-3/2}$.

### Step 3 — Small-signal voltage gain

To find the short-circuit transconductance $G_m$, short the output node (`D2 = D3`) to ac ground ($v_{out} = 0$) in Fig. 1(b). KCL at `D1 = S2` yields

$$
g_{m1}v_{in} + (g_{m2}+g_{mbs2}+g_{ds1}+g_{ds2})v_1 = 0 \implies v_1 = -\frac{g_{m1}v_{in}}{g_{m2}+g_{mbs2}+g_{ds1}+g_{ds2}}.
$$

The short-circuit current pulled downward out of `D2` is therefore

$$
i_{sc} = -(g_{m2}+g_{mbs2}+g_{ds2})v_1 = g_{m1}\frac{g_{m2}+g_{mbs2}+g_{ds2}}{g_{m2}+g_{mbs2}+g_{ds1}+g_{ds2}}\,v_{in} = G_m v_{in}.
$$

Since $(g_{m2}+g_{mbs2})r_{ds1} \gg 1$, almost all of M1's small-signal current $g_{m1}v_{in}$ flows through M2 to the output rather than shunting through $r_{ds1}$, so $G_m \approx g_{m1}$. Hence

$$
A_v = -G_m R_{out} \approx -g_{m1}R_{out} \approx -\frac{\sqrt{2K'_1(W/L)_1}\,I_D^{-1}}{\dfrac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}}\ \propto\ I_D^{1/2}\cdot I_D^{-3/2} = I_D^{-1}.
$$

Neglecting body effect ($\eta_2 = \eta_3 = 0$),

$$
A_v \approx -\frac{\sqrt{2K'_1(W/L)_1}\,I_D^{-1}}{\dfrac{\lambda_1\lambda_2}{\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{\sqrt{2K'_3(W/L)_3}}}\ \propto\ I_D^{-1}.
$$

### Step 4 — Dominant pole and consistency check

The output node carries both the very large resistance $R_{out} \sim (1+\eta)g_mr_{ds}^2$ and the fixed load capacitance $C_{out}$. By comparison, the low-frequency open-circuit resistance at an internal cascode node such as `D1 = S2` is only of order $r_{ds}$ ($R_{10} = r_{ds1}\parallel\dfrac{r_{ds2}+R_{up}}{1+(g_{m2}+g_{mbs2})r_{ds2}} \lesssim r_{ds1}$, smaller than $R_{out}$ by a factor of $\sim g_mr_{ds} \gg 1$). Above $|p_1|$, $C_{out}$ shorts the output node to ac ground, so the internal cascode nodes `D1 = S2` and `D4 = S3` see only $\approx 1/(g_{m2}+g_{mbs2})$ and $\approx 1/(g_{m3}+g_{mbs3})$, placing their non-dominant poles near $(g_{m2}+g_{mbs2})/C_1$ and $(g_{m3}+g_{mbs3})/C_4$ ($\propto I_D^{1/2}$, far above $|p_1|$). The dominant pole is therefore set by the output node:

$$
|p_1| \approx \frac{1}{R_{out}C_{out}} \approx \frac{I_D^{3/2}}{C_{out}}\left[\frac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\frac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}\right]\ \propto\ I_D^{3/2}.
$$

As a consistency check, the gain–bandwidth product is $\mathrm{GBW} = |A_v|\cdot|p_1| \approx g_{m1}/C_{out} \propto I_D^{1/2}$, which matches $I_D^{-1}\cdot I_D^{3/2} = I_D^{1/2}$.

Summary: $R_{out}\propto I_D^{-3/2}$, $|A_v|\propto I_D^{-1}$, and $|p_1|\propto I_D^{3/2}$. Compared with a simple cascode using a plain current-source load ($R_{out} \propto I_D^{-1}$, $|A_v| \propto I_D^{-1/2}$, $|p_1| \propto I_D$), each exponent is one half-power stronger in magnitude because neither branch here has a single $r_{ds}$ limiting the output resistance.
