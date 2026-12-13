# Golden Solution - R279

## Reference answer

Let $S=|V_{SG3}|$ and $\beta_p=\mu_p C_{ox}(W/L)_3$. Each matched saturated branch carries $I_{SS}/2$, giving $V_Q=V_X=V_{DD}-S$. With channel-length modulation solve $I_{SS}=\beta_p(S-|V_{THP}|)^2(1+\lambda_p S)$ for $S$. Omitting the modulation factor in the dc current gives $S\approx |V_{THP}|+\sqrt{I_{SS}/\beta_p}$.
- Capacitor continuity gives $V_{out}(0^+)=V_Q$. The input falls by $\Delta V$, giving the final value $V_Q-A_v\Delta V$.
- $A_v=g_{m1}(r_{O2}\|r_{O4})(2g_{m4}r_{O4}+1)/[2(g_{m4}r_{O4}+1)]$. For $g_{m4}\gg g_{o2},g_{o4}$, $A_v\approx g_{m1}(r_{O2}\|r_{O4})$, $R_{out}\approx r_{O2}\|r_{O4}$.

$$V_{out}(t)=V_Q-A_v\Delta V(1-e^{-t/\tau}),\qquad \tau=R_{out}C_L.$$

## Grading notes

+2: initial value $V_{DD} - |V_{GS3}|$ (= the mirror node voltage at $I_{SS}/2$), final value lower by $g_{m1}(r_{O2}\|r_{O4})\Delta V$, and $\tau = (r_{O2}\|r_{O4})C_L$. Exact small-signal results that keep the $g_o$ terms and reduce to these for $g_m \gg g_o$ are equally correct, e.g. $\tau = C_L(g_{o2}+2g_{m4}+2g_{o4})/[2(g_{o2}+g_{o4})(g_{m4}+g_{o4})]$ and gain $g_{m1}(2g_{m4}+g_{o4})/[2(g_{o2}+g_{o4})(g_{m4}+g_{o4})]$; do not deduct for not writing the approximate form explicitly. +1: all three right in form but the direction of the output change wrong or unstated, or the initial value not expressed. 0: τ right but initial/final values missing or wrong. -2 (asserted as fact): $\tau = C_L/g_m$, $\tau = r_{O4}C_L$ with the claim that $M_2$ contributes nothing, a final change of only $\Delta V$ or of $(g_{m1}/2)(r_{O2}\|r_{O4})\Delta V$, or $V_{out}$ jumping at $t = 0$.
