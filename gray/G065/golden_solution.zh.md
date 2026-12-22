# 参考答案 — G065

## 参考答案

直流输出电压为 $V_O\approx 1.325\ \mathrm V$，小信号增益为 $v_o/v_i\approx +0.835\ \mathrm{V/V}$。

### 直流输出电压

栅极直流电压为 $3\ \mathrm V$，漏极接 $5\ \mathrm V$，衬底接地。源极接并联的 $200\ \mu\mathrm A$ 电流下拉支路和 $R=10\ \mathrm{k\Omega}$。取 $V_{SB}=V_O$ 和 $\beta=\mu_n C_{ox}(W/L)=900\ \mu\mathrm{A/V^2}$，由源极节点电流定律和饱和区平方律得

$$
200\ \mu\mathrm A+\frac{V_O}{R}
=\frac{\beta}{2}\bigl[3\ \mathrm V-V_O-V_t(V_O)\bigr]^2,
\qquad
V_t(V_O)=V_{t0}+\gamma\bigl(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\bigr).
$$

取过驱动电压为正的解，得 $V_O\approx 1.32459\ \mathrm V$、$V_t\approx 0.816\ \mathrm V$。因此 $I_D\approx (200+132.46)\ \mu\mathrm A=332.46\ \mu\mathrm A$，且 $V_{DS}=5\ \mathrm V-V_O\approx 3.675\ \mathrm V$ 大于 $V_{GS}-V_t\approx 0.860\ \mathrm V$，器件确实处于饱和区。

### 小信号增益

在该偏置点，

$$
g_m=\sqrt{2\beta I_D}\approx 0.7736\ \mathrm{mS},
\qquad
g_{mb}=g_m\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}\approx 0.05284\ \mathrm{mS}.
$$

理想电流下拉支路在小信号等效电路中开路，且 $\lambda=0$ 时漏源输出电导为零。将 $v_{gs}=v_i-v_o$、$v_{bs}=-v_o$ 代入源极节点电流方程，得

$$
g_m(v_i-v_o)-g_{mb}v_o=\frac{v_o}{R},
\qquad
\frac{v_o}{v_i}
=\frac{g_m}{g_m+g_{mb}+1/R}
\approx \frac{0.7736}{0.7736+0.05284+0.1000}=0.835.
$$

## 评分说明

- +2 分。$V_O$ 在 $1.29$ 至 $1.35\ \mathrm V$ 之间，增益在 $0.82$ 至 $0.85$ 之间，并计入体效应和 $R$。
- +1 分。一项结果正确、另一项有小误差，或者直流偏置仅按 $I_D=200\ \mu\mathrm A$ 求得（$V_O$ 约为 $1.50\ \mathrm V$），但在该偏置下使用了正确的增益公式。
- 0 分。增益公式的其余部分正确，但遗漏了体效应（在正确偏置下 $g_m/(g_m+1/R)\approx 0.886$），或者仅一项结果正确且另一项不符合上述 +1 分条件。
- −2 分。明确断言增益大于 1 或为负、$R$ 串接在源极，或输出电压高于 $1.63\ \mathrm V$。这里的 $1.63\ \mathrm V$ 是断开并联电阻且忽略体效应时的基准值，由 $3\ \mathrm V-V_{t0}-\sqrt{2(200\ \mu\mathrm A)/\beta}$ 得到。
