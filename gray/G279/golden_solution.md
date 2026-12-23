# Golden Solution - G279

## Reference answer

$\mathcal{R} \approx 838$, $v_o/v_i \approx 0.9988$, $R_{in} \approx 839\ \mathrm{M\Omega}$, $R_{out} \approx 0.235\ \Omega$ (exact).

- $g_m = \sqrt{2k'(W/L)I_D} = 4.2426\ \mathrm{mS} \approx 4.243\ \mathrm{mS}$, $g_{mb} = g_m\gamma/(2\sqrt{2|\phi_f|+V_{SB}})\big|_{V_{SB}=0} = 0.8216\ \mathrm{mS} \approx 0.822\ \mathrm{mS}$.
- $\mathcal{R}$ ($v_i = 0$): replace $a_v v_x$ by test voltage $v_t$; no gate current flows in $R_o$, so $v_g = v_t$; output-node KCL gives $g_m(v_t - v_o) = (g_{mb} + 1/R_i)v_o \Rightarrow v_o = v_t\,g_m/(g_m+g_{mb}+1/R_i) = 0.8376\,v_t$; $v_x = -v_o$; $\mathcal{R} = a_v\,g_m/(g_m+g_{mb}+1/R_i) = 837.6$.
- $A_\infty = 1$; $d$ ($a_v = 0$): gate is grounded and $v_i$ reaches the output only through $R_i$, so $d = (1/R_i)/(g_m+g_{mb}+1/R_i) = 1.974\times10^{-4} \approx 1.97\times10^{-4}$.
- $A = A_\infty\frac{\mathcal{R}}{1+\mathcal{R}} + \frac{d}{1+\mathcal{R}} = \frac{837.6}{838.6} + \frac{1.974\times10^{-4}}{838.6} = 0.99881 \approx 0.9988$.
- $R_{in}$: $R_{in}(a_v{=}0) = R_i + 1/(g_m+g_{mb}) = 1.0002\ \mathrm{M\Omega}$; $\mathcal{R}(\text{short}) = 837.6$, $\mathcal{R}(\text{open}) = 0 \Rightarrow R_{in} = 1.0002\ \mathrm{M\Omega}\cdot(1+837.6)/(1+0) = 838.8\ \mathrm{M\Omega} \approx 839\ \mathrm{M\Omega}$.
- $R_{out}$: $R_{out}(a_v{=}0) = [1/(g_m+g_{mb})]\|R_i = 197.4\ \Omega$; $\mathcal{R}(\text{short}) = 0$, $\mathcal{R}(\text{open}) = 837.6 \Rightarrow R_{out} = 197.4\ \Omega\cdot(1+0)/(1+837.6) = 0.2354\ \Omega \approx 0.235\ \Omega$.

## Grading notes

Four quantities. +2: $\mathcal{R}$ 820–855, gain 0.9987–0.9989, $R_{in}$ 0.82–0.86 GΩ (820–860 MΩ), $R_{out}$ 0.230–0.240 Ω, with body effect and correct Blackman port conditions. +1: one value off by a computational slip, with otherwise correct analysis. 0: two of four right with valid setup; or neglecting the body effect ($\mathcal{R} \approx 1000$, $R_{in} \approx 1.00\ \mathrm{G\Omega}$, gain $\approx 0.9990$, leaving only $R_{out} \approx 0.235\ \Omega$ in range) or computing $g_{mb}$ with a wrong formula (e.g., $\gamma/(2\sqrt{|\phi_f|})$ instead of $\gamma/(2\sqrt{2|\phi_f|})$, giving $\mathcal{R} \approx 785$ and $R_{in} \approx 786\ \mathrm{M\Omega}$), with otherwise correct return-ratio and Blackman analysis. −2 (asserted as fact): input-port open return ratio taken as nonzero (giving $R_{in} \approx 1\ \mathrm{M\Omega}$), output resistance not reduced by feedback, or a wrong $A_\infty$.
