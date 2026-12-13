令 $S=|V_{SG3}|$，$\beta_p=\mu_p C_{ox}(W/L)_3$。匹配饱和支路各流过 $I_{SS}/2$，故 $V_Q=V_X=V_{DD}-S$。计入沟道长度调制时由 $I_{SS}=\beta_p(S-|V_{THP}|)^2(1+\lambda_p S)$ 求 $S$。忽略偏置电流的调制因子时 $S\approx |V_{THP}|+\sqrt{I_{SS}/\beta_p}$。
- $C_L$ 保持电压连续，$V_{out}(0^+)=V_Q$。输入下降 $\Delta V$，终值为 $V_Q-A_v\Delta V$。
- $A_v=g_{m1}(r_{O2}\|r_{O4})(2g_{m4}r_{O4}+1)/[2(g_{m4}r_{O4}+1)]$. 当 $g_{m4}\gg g_{o2},g_{o4}$ 时，$A_v\approx g_{m1}(r_{O2}\|r_{O4})$, $R_{out}\approx r_{O2}\|r_{O4}$。

$$V_{out}(t)=V_Q-A_v\Delta V(1-e^{-t/\tau}),\qquad \tau=R_{out}C_L.$$
