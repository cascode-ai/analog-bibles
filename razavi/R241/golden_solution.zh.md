# 参考答案 - R241

采用常用的饱和区 $g_m$ 和 $r_O$ 估算式，$V_{out}-V_F\approx-18.5\ \mathrm{mV}$。

- 令 $\delta=|V_{TH4}|-|V_{TH3}|=1\ \mathrm{mV}$。令 NMOS 和 PMOS 的右支路减左支路电流差相等，得
  $$\frac{V_{out}-V_F}{r_{O2}}=-g_{m4}\delta-\frac{V_{out}-V_F}{r_{O4}}.$$
- $I_D=I_{D5}/2=0.25\ \mathrm{mA}$ 时，$g_{m4}\approx\sqrt{2\mu_p C_{ox}(W/L)I_D}=1.39\ \mathrm{mS}$。用 $r_{Oj}\approx1/(\lambda_j I_D)$ 得 $M_2$ 的输出电阻为 $40\ \mathrm{k}\Omega$，$M_4$ 的为 $20\ \mathrm{k}\Omega$。所以 $V_{out}-V_F=-g_{m4}(r_{O2}\|r_{O4})\delta$。

## 评分说明

- +2：得出 $V_{out}$ 比 $V_F$ 低 15–27 mV，使用 $g_{m4}(r_{O2}\|r_{O4})\delta$，或用等价的输入折算误差 $g_{m4}\delta/g_{m1}$ 乘以增益 $g_{m1}(r_{O2}\|r_{O4})$。
- +1：幅值正确但符号错误或未说明符号，或因输出电阻的估算使幅值相差不超过 1.5 倍。
- 0：机理正确，但把输出电阻仅取为 $r_{O4}$，或数值误差更大。
- -2（若作为确定结论给出）：认为偏差仅为 1 mV、偏差为零，或用单只器件的 $g_mr_O$ 和错误的 $\lambda$ 算出数百毫伏。
