# 参考答案 - R137

## 参考答案

$(W/L)_1 \approx 82.9$（例如 41.5/0.5），$(W/L)_2 \approx 11.7$（例如 5.8/0.5），其中 $V_b = V_{GS2} = 1.5$ V。

- $V_{GS1} = V_{in} - V_{out} = 1\ \mathrm{V} \implies$ 过驱动电压（overdrive voltage）$V_{ov1} = 0.3\ \mathrm{V} \implies (W/L)_1 = 2I_D/(\mu_nC_{ox}V_{ov1}^2) = 1\ \mathrm{mA}/[134\ \mu\mathrm{A/V^2} \times (0.3\ \mathrm{V})^2] \approx 82.9$。
- $V_{GS2} = 1.5\ \mathrm{V} \implies$ 过驱动电压 $V_{ov2} = 0.8\ \mathrm{V} \implies (W/L)_2 = 1\ \mathrm{mA}/[134\ \mu\mathrm{A/V^2} \times (0.8\ \mathrm{V})^2] \approx 11.7$。
- 注：当 $V_{out} \ge 0.8$ V，即 $V_{in} \ge 1.8$ V 时，$M_2$ 保持在饱和区（saturation region）。

## 评分说明

- +2 分。两管宽长比分别约为 83 和 11.7（容差 ±3%）。只要宽长比正确，沟道长度可自由选取。
- +1 分。有一处计算失误。
- 0 分。只有一管的宽长比正确。
- −2 分。把 $V_{GS2}$ 取成 0.5 V、颠倒栅源电压差的符号、求过驱动时漏减阈值，或因漏掉平方律的系数 2 而把尺寸算成一半或两倍。
