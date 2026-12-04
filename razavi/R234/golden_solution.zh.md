# 参考答案 - R234

$$
V_b=2\left[V_{TH}+\sqrt{\frac{2I_{REF}}{\mu_n C_{ox}(W/L)}}\right]\approx1.873\ \mathrm V .
$$

- 二极管连接的基准管设定 $V_X=V_{GS1}\approx0.937\ \mathrm V$。
- 令 $V_Y=V_X$ 后，$I_{D2}=I_{D3}=I_{REF}$，故饱和的 $M_3$ 需要 $V_{GS3}=V_{GS1}$。
- 该偏置要求 $V_P\ge V_b-V_{TH}\approx1.173\ \mathrm V$。

## 评分说明

- +2：$V_b$ 为 1.85–1.89 V，且 $V_{GS}\approx0.94\ \mathrm V$。
- +1：关系式 $V_b=V_{GS1}+V_{GS3}$ 正确，但有小的算术错误。
- 0：关系式正确，但计算时采用错误的 $W/L$，例如 20 或 100。
- -2（当作正确结论给出时）：使用 $V_b=V_{GS}$ 或 $V_b=V_{GS}+V_{TH}$，或在 $\gamma=0$ 时仍计入体效应导致的阈值变化。
