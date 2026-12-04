# 参考答案 - R226

在题给偏置点，对电流归一化的灵敏度为 $2.37\ \mathrm{V^{-1}}$。

- 令 $\alpha=R_2/(R_1+R_2)=V_{GS}/V_{DD}$，$V_{ov}=V_{GS}-V_{TH}$。对 $I_{out}=\tfrac12\mu_n C_{ox}(W/L)(\alpha V_{DD}-V_{TH})^2$ 求导，得到
  $$\frac{\partial I_{out}}{\partial V_{DD}}=g_m\alpha,\qquad
  \frac{1}{I_{out}}\frac{\partial I_{out}}{\partial V_{DD}}=\frac{2\alpha}{V_{ov}}.$$
- $I_{out}=0.5\ \mathrm{mA}$ 时，$V_{ov}=\sqrt{2I_{out}/[\mu_n C_{ox}(W/L)]}\approx0.273\ \mathrm{V}$，$\alpha=(V_{TH}+V_{ov})/V_{DD}\approx0.324$。未归一化的导数约为 $1.19\ \mathrm{mA/V}$。若将对电流归一化的灵敏度再乘 $V_{DD}$，无量纲灵敏度为 $2V_{GS}/V_{ov}\approx7.12$。

## 评分说明

- +2：明确采用哪一种归一化，公式正确或等价，数值误差在 ±5% 内。接受仅对电流归一化所得的 $2.37\ \mathrm{V^{-1}}$，或无量纲灵敏度约 7.1。
- +1：公式正确但数值有小误差，或仅正确给出未归一化的 $1.19\ \mathrm{mA/V}$。
- 0：方法正确，但分压比例或过驱动电压取自错误的设计点。
- -2（若作为确定结论给出）：误用线性关系而漏掉因子 2（例如 $1.19\ \mathrm{V^{-1}}$ 或无量纲的 3.6），认定电流随 $V_{DD}$ 上升而下降，或认定电流与 $V_{DD}$ 无关。
