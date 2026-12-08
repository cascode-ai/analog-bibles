# 参考答案 - R131

## 参考答案

$V_{in}\approx1.353$ V，$A_v\approx-5.29$。此时 $I_D\approx1.17$ mA，$V_{out}\approx0.653$ V。

- 由表 2.1，$\mu_n C_{ox}=\mu_n(3.9\epsilon_0/t_{ox})\approx134.29\ \mu\mathrm{A/V^2}$，故 $\beta=\mu_n C_{ox}(W/L)\approx13.429\ \mathrm{mA/V^2}$。边缘处 $V_{out}=V_{in}-V_{TH}$，由电阻压降得到 $3\ \mathrm V=V_{ov}+\frac12\beta(R_D+R_S)V_{ov}^2$。
- 取正根 $V_{ov}\approx0.41808$ V，得 $I_D\approx1.17360$ mA，再由 $V_{in}=V_{TH}+V_{ov}+I_DR_S$ 求输入电压。
- $g_m=\beta V_{ov}\approx5.614$ mS，故 $A_v=-g_mR_D/(1+g_mR_S)\approx-5.29$。

## 评分说明

- +2 分。输入约 1.35 V（±0.01 V），增益约 −5.3（±3%）。
- +1 分。其余部分正确，只有一处局部错误。
- 0 分。列式正确，但过驱动电压的计算错误影响两个结果。
- −2 分。偏置计算忽略 $R_S$、给出无源极退化的增益，或断言正增益。
