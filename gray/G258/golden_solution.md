# Golden Solution - G258

## Reference answer

(1) $\mathcal{R} \approx 4.0\times10^5$ ($4.01\times10^5$), $v_o/i_i \approx -10.0$ kΩ ($-9999.97$ Ω), $Z_{in} \approx 9.6$ mΩ ($9.56$ mΩ), $Z_{out} \approx 8.7$ mΩ ($8.73$ mΩ). (2) $Z_{out} \approx 39$ mΩ ($38.6$ mΩ).

- $g_m = I_C/V_T = 38.46$ mS, $r_\pi = \beta/g_m = 5.2$ kΩ, $r_o = V_A/I_C = 50$ kΩ; $R = 5\text{ k}\Omega\|r_o = 4545$ Ω. Collector nodes of $Q_1$, $Q_2$: $R\|r_\pi = 2425$ Ω (stage gain magnitude $g_m(R\|r_\pi) = 93.28$).
- $\mathcal{R}$ (input open, $i_i = 0$): $Q_3$ drives $R_3 = R\|(R_F + r_{\pi1}) = 4545\text{ }\Omega\|15.2\text{ k}\Omega = 3499$ Ω ($g_m R_3 = 134.58$); $v_{be1}/v_o = r_{\pi1}/(r_{\pi1}+R_F) = 0.3421$. Using unrounded intermediates, $\mathcal{R} = (93.28)^2\times 134.58\times 0.3421 = 4.006\times10^5 \approx 4.01\times10^5$.
- $A_\infty = -R_F = -10$ kΩ; $d$ ($g_{m1} = 0$): $i_i$ sees $Z_{in}(0) = r_{\pi1}\|(R_F + R) = 3831$ Ω, $v_o = 3831\,i_i\times 4545/14{,}545 = 1197\,i_i \implies d = 1.20$ kΩ ($d/(1+\mathcal{R}) = +0.0030$ Ω, negligible compared to $A_\infty$). $A = -9999.975 + 0.003 = -9999.97$ Ω $\approx -10.0$ kΩ.
- Blackman's formula ($\mathcal{R}(\text{short}) = 0$, $\mathcal{R}(\text{open}) = \mathcal{R}$ at both ports): $Z_{in} = 3831/(1+\mathcal{R}) = 9.56$ mΩ; $Z_{out} = 3499/(1+\mathcal{R}) = 8.73$ mΩ.
- (2) With $R_S = 1$ kΩ in parallel with $i_i$: base node to ground $r_{\pi1}\|R_S = 838.7$ Ω, $Q_3$ load $R_3' = R\|(R_F + r_{\pi1}\|R_S) = 4545\text{ }\Omega\|10.84\text{ k}\Omega = 3202$ Ω ($g_m R_3' = 123.17$), $v_{be1}/v_o = 838.7/10{,}838.7 = 0.07738$; $\mathcal{R}' = (93.28)^2\times 123.17\times 0.07738 \approx 8.29\times10^4$ (unrounded $8.294\times10^4$); $Z_{out}' = 3202/(1+\mathcal{R}') = 38.6$ mΩ $\approx 39$ mΩ.

## Grading notes

Two parts, 75% / 25%. +2: $\mathcal{R} \approx 4.01\times10^5$ (±5%), $v_o/i_i \approx -10.0$ kΩ ($-9999.97$ Ω or $-10$ kΩ with finite-loop-gain error noted), $Z_{in} \approx 9.56$ mΩ (±5%), $Z_{out} \approx 8.73$ mΩ (±5%), and part (2) $Z_{out}' \approx 38.6$ mΩ (±5%), using return-ratio analysis w.r.t. $g_{m1}$ and Blackman's formula (computing $d \approx 1.2$ kΩ and noting $d/(1+\mathcal{R})$ is negligible is sufficient). +1: one quantity off by an arithmetic slip; or two-port analysis used instead of return-ratio analysis (yielding $T \approx 3.58\times10^5$ in part (1) and $T' \approx 8.09\times10^4$ in part (2), which legitimately differs from $\mathcal{R}$, while gain and impedances still match to within 5%). 0: about half right (e.g., part (1) mostly right with part (2) missing or wrong, or two quantities off). −1: $r_o$ ($V_A = 50$ V) neglected across all stages (shifting $\mathcal{R}$ by +19% and impedances by 10–15%), or multiple calculation errors while keeping correct feedback polarity and topology. −2 (asserted as fact): impedances multiplied rather than divided by $(1+\mathcal{R})$, wrong sign of gain, or $r_\pi$ loading ignored so that $\mathcal{R}$ is off by more than $\times 2$.
