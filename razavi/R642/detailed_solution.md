# Detailed solution - R642

**Approach.** The specification $g_{m3,4}R = 0.5$ fixes the transconductance that $M_3$ and $M_4$ must provide when each carries $I_T/2$. Verifying saturation at DC balance and inverting the long-channel ($\lambda = 0$) square-law relation $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$ then gives $(W/L)_{3,4}$.

### Step 1 — Role of $M_3$–$M_4$ and the required transconductance

In the differential half circuit (with the common source of $M_3$–$M_4$ at ac virtual ground and $\lambda = 0$), applying $+v_x$ to the drain of $M_3$ and $-v_x$ to the drain of $M_4$ gives $v_{gs3} = -v_x$ and $i_{d3} = -g_{m3,4}v_x$, so the cross-coupled pair presents $-1/g_{m3,4}$ per half circuit in parallel with $R$. Steering current from $M_1$–$M_2$ into $M_3$–$M_4$ raises the effective load resistance and lowers the output pole $\omega_p = (1 - g_{m3,4}R)/(RC_L)$, which tunes the oscillation frequency downward (the stage voltage gain $g_{m1,2}R_{\text{eff}}$ rises initially as $I_1$ increases from zero, peaks at $I_1 = 0.25I_T$, and falls if $I_{SS}$ becomes too small without an auxiliary current $I_H$). With $g_{m3,4}R = 0.5 < 1$, the net load stays positive even at $I_1 = I_T$, so the stage does not latch:

$$R_{\text{eff}} = R \parallel \left(-\frac{1}{g_{m3,4}}\right) = \frac{R}{1 - g_{m3,4}R} = 2R .$$

With $R = 546\ \Omega$, the required transconductance is

$$g_{m3,4} = \frac{0.5}{R} = \frac{0.5}{546\ \Omega} = 9.158\times10^{-4}\ \mathrm{S} \approx 0.916\ \mathrm{mS}.$$

### Step 2 — Operating region and aspect ratio from the square law

The condition applies when all of $I_T$ is steered to the cross-coupled pair ($I_1 = I_T$) and splits equally at DC balance:

$$I_{D3} = I_{D4} = \frac{I_T}{2} = 0.5\ \mathrm{mA}.$$

At DC balance ($V_{D3} = V_{D4}$), cross-coupling ties each gate to the opposite drain ($V_{G3} = V_{D4} = V_{D3}$ and $V_{G4} = V_{D3} = V_{D4}$), giving $V_{DG3} = V_{DG4} = 0 < V_{TH}$ ($V_{DS} = V_{GS} > V_{GS} - V_{TH}$). Thus $M_3$ and $M_4$ operate in saturation provided $V_{DD}$ has adequate headroom for the load drop ($I_DR = 0.273\ \mathrm{V}$), $V_{GS3,4}$, and the tail devices ($M_6$ and $I_T$).

Neglecting channel-length modulation ($\lambda = 0$), inverting $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$ gives

$$\left(\frac{W}{L}\right)_{3,4} = \frac{g_{m3,4}^2}{2\mu_nC_{ox}I_{D3,4}} = \frac{(0.5/R)^2}{2\mu_nC_{ox}(I_T/2)} = \frac{1}{4\mu_nC_{ox}I_TR^2}.$$

Using unrounded intermediate values ($g_{m3,4} = 0.5/546\ \mathrm{S}$):

$$
\begin{aligned}
g_{m3,4}^2 &= \left(\frac{0.5}{546\ \Omega}\right)^2 = 8.386\times10^{-7}\ \mathrm{S^2},\\
2\mu_nC_{ox}I_{D3,4} &= 2\,(134\times10^{-6}\ \mathrm{A/V^2})(0.5\times10^{-3}\ \mathrm{A}) = 1.340\times10^{-7}\ \mathrm{A^2/V^2},\\
\left(\frac{W}{L}\right)_{3,4} &= \frac{8.386\times10^{-7}}{1.340\times10^{-7}} = 6.258 \approx 6.26 .
\end{aligned}
$$

With $L = 0.5\ \mu\mathrm{m}$, this gives $W \approx 3.13\ \mu\mathrm{m}$ (about $3.1\ \mu\mathrm{m}$).

### Step 3 — Check by scaling from $M_1$–$M_2$

With $(W/L)_{1,2} = 50/0.5 = 100$ at $I_{D1,2} = 0.5\ \mathrm{mA}$,

$$g_{m1,2} = \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})} = 3.661\ \mathrm{mS},$$

so $2/g_{m1,2} = 546.4\ \Omega$: the given $R = 546\ \Omega$ is the three-digit rounded value that yields $g_{m1,2}R \approx 2$ (literally $1.999$). Since $g_m \propto \sqrt{W/L}$ at fixed current, a quarter of that transconductance ($g_{m3,4}R = 0.5$ versus $g_{m1,2}R = 2$) needs one sixteenth of the aspect ratio:

$$\left(\frac{W}{L}\right)_{3,4} = \frac{(W/L)_{1,2}}{16} = \frac{100}{16} = 6.25 . \ \checkmark$$

This agrees with $6.26$ to $0.13\%$, the small difference arising solely from rounding $546.4\ \Omega$ to $546\ \Omega$.

The corresponding overdrive voltage is $V_{ov3,4} = 2I_{D3,4}/g_{m3,4} = 1\ \mathrm{mA}/(0.9158\ \mathrm{mS}) = 1.09\ \mathrm{V}$, much larger than that of $M_1$–$M_2$ ($V_{ov1,2} = 2I_{D1,2}/g_{m1,2} = 0.273\ \mathrm{V} \approx 0.27\ \mathrm{V}$), which sets the supply-headroom demand when all of $I_T$ is steered into $M_3$–$M_4$.

### Result

$$\left(\frac{W}{L}\right)_{3,4} = \frac{1}{4\mu_nC_{ox}I_TR^2} = \frac{(0.5/546\ \Omega)^2}{2(134\ \mu\mathrm{A/V^2})(0.5\ \mathrm{mA})} \approx 6.26,$$

or $6.25$ using unrounded $R = 2/g_{m1,2} \approx 546.4\ \Omega$ (one sixteenth of the aspect ratio of $M_1$–$M_2$), corresponding for example to $W \approx 3.13\ \mu\mathrm{m}$ with $L = 0.5\ \mu\mathrm{m}$.

**Common mistake.** Using the full $I_T = 1\ \mathrm{mA}$ per device, which gives $(W/L)_{3,4} = 8.386\times10^{-7}/(2.680\times10^{-7}) \approx 3.13$. The condition is specified for each of $M_3$ and $M_4$ carrying $I_T/2$.

**Common mistake.** Using a wrong transconductance formula, such as $g_m = \mu_nC_{ox}(W/L)I_D$ or omitting the factor of 2 in $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$, or assuming an overdrive voltage the problem does not give. Only the given drain current is needed in $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$.
