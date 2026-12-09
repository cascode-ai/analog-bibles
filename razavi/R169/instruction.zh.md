考虑图 4.32 所示电路，假设 $(W/L)_{1,2} = 50/0.5$ 且 $R_D = 2\ \mathrm{k}\Omega$。设 $R_{SS}$ 表示一个 $(W/L)_{SS} = 50/0.5$、漏极电流为 $1\ \mathrm{mA}$ 的 NMOS 电流源的输出阻抗。输入信号由 $V_{in,DM} = 10\ \mathrm{mV}_{pp}$ 和 $V_{in,CM} = 1.5\ \mathrm{V} + V_n(t)$ 组成，其中 $V_n(t)$ 表示峰峰值幅度为 $100\ \mathrm{mV}$ 的噪声。假设 $\Delta R/R = 0.5\%$。

计算 CMRR。

### 教材共用条件

除非另有说明，在以下习题中使用表 2.1 所示的器件数据，并在必要时假设 $V_{DD} = 3\ \mathrm{V}$。所有器件尺寸均为有效值，单位为微米。

**表 2.1** Level 1 SPICE 模型（NMOS）：

| 参数 | 数值 | 单位 | 含义 |
| --- | --- | --- | --- |
| VTO | 0.7 | $\mathrm{V}$ | 零 $V_{SB}$ 下的阈值电压 |
| GAMMA | 0.45 | $\mathrm{V}^{1/2}$ | 体效应系数 |
| PHI | 0.9 | $\mathrm{V}$ | $2\Phi_F$ |
| UO | 350 | $\mathrm{cm}^2/\mathrm{V/s}$ | 沟道迁移率 |
| TOX | 9e-9 | $\mathrm{m}$ | 栅氧化层厚度 |
| LAMBDA | 0.1 | $\mathrm{V}^{-1}$ | 沟道长度调制系数 |
