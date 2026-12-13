# 参考答案 - G001

采用平面突变结耗尽近似。$W_1$ 和 $W_2$ 分别为 p 侧和 n 侧的耗尽深度，$V_j$ 为耗尽区电压。

$$V_T=\frac{kT}{q},\qquad \psi_0=V_T\ln\frac{N_A N_D}{n_i^2}=(0.026\ \mathrm V)\ln(3.556\times10^{12})\approx0.751\ \mathrm V.$$

$$
 W_1=\sqrt{\frac{2\epsilon_{Si}V_j}{qN_A(1+N_A/N_D)}},\qquad
 W_2=\frac{N_A}{N_D}W_1,\qquad
 |\mathcal E_{\max}|=\frac{qN_AW_1}{\epsilon_{Si}}.
 $$

取 $V_R=5\ \mathrm V$，得 $V_j=\psi_0+V_R=5.751\ \mathrm V$。$W_1\approx0.930\ \mu\mathrm m$，$W_2\approx0.0744\ \mu\mathrm m$，总宽度约 $1.00\ \mu\mathrm m$。冶金结处的峰值电场为 $1.14\times10^5\ \mathrm{V/cm}$。

## 评分说明

- +2：内建电势为 0.74–0.76 V，p 侧耗尽深度为 0.90–0.96 µm，n 侧为 0.072–0.077 µm，峰值电场为 (1.11–1.17)×10⁵ V/cm。取 ε = 11.7ε₀ 或 nᵢ = 1.45×10¹⁰ cm⁻³ 且结果在上述范围内亦可。
- +1：其余正确但有一处算术错误，或已求内建电势、明确说明在求耗尽深度时忽略该项（p 侧约 0.87 µm，峰值约 1.07×10⁵ V/cm）。
- 0：内建电势正确，但耗尽深度或电场因疏漏出错，或只给出部分所求量。
- -2（将错误结论当作确定结果）：颠倒 p、n 两侧深度，宽度式漏掉因子 2，把平均场 V/W 当作峰值，或因单位错误相差一个数量级。
