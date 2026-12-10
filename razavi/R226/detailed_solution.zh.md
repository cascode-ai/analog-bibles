# 详细步骤 - R226

**思路：** 先把电流表示为电源电压的函数，再在题给设计点求导。

### 第 1 步 — 分压关系与器件模型

源极按图接地，默认 NMOS 衬底接地（$V_{SB}=0$，故 $V_{TH}=V_{TH0}=0.7\ \mathrm{V}$）且栅极电流可忽略，因此 $V_{GS}=\alpha V_{DD}$，其中 $\alpha=R_2/(R_1+R_2)$ 在电源变化时保持不变。$\lambda=0$ 时的饱和区平方律给出

$$I_{out}=\tfrac12\mu_n C_{ox}(W/L)(\alpha V_{DD}-V_{TH})^2,\qquad V_{ov}=\alpha V_{DD}-V_{TH}.$$

该表达式适用于满足 $V_{ov}>0$ 且 $V_{DS}\ge V_{ov}$ 的工作点附近。

### 第 2 步 — 对电源电压求导

电源电压的微小变化经分压后，使栅压变化量为其 $\alpha$ 倍。晶体管通过跨导 $g_m=\partial I_{out}/\partial V_{GS}=\mu_nC_{ox}(W/L)V_{ov}$ 将栅压变化转换为电流变化，因此

$$\frac{\partial I_{out}}{\partial V_{DD}}
=\mu_n C_{ox}(W/L)V_{ov}\alpha=g_m\alpha,\qquad
\frac{1}{I_{out}}\frac{\partial I_{out}}{\partial V_{DD}}=\frac{2\alpha}{V_{ov}}.$$

因子 2 来自电流的平方律。器件处于导通偏置点时，导数为正。

### 第 3 步 — 代入设计点

由表 2.1（`UO` $=350\ \mathrm{cm^2/V/s}$、`TOX` $=9\times10^{-9}\ \mathrm{m}$）与 $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$ 得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$、$\mu_n C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$。由 $W/L=50/0.5=100$ 得 $\mu_n C_{ox}(W/L)\approx13.4\ \mathrm{mA/V^2}$（保留 $134.3\ \mu\mathrm{A/V^2}$ 时灵敏度差异小于 $0.1\%$）。从电流方程求正的过驱动电压，得到

$$V_{ov}=\sqrt{\frac{2I_{out}}{\mu_n C_{ox}(W/L)}}
=\sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}}\approx0.27318\ \mathrm{V}.$$

于是 $V_{GS}=V_{TH}+V_{ov}\approx0.97318\ \mathrm{V}$，$\alpha=V_{GS}/V_{DD}\approx0.32439$，且 $g_m=\mu_n C_{ox}(W/L)V_{ov}\approx3.661\ \mathrm{mS}$。代入第 2 步的公式，得到

$$\frac{\partial I_{out}}{\partial V_{DD}}\approx(3.661\ \mathrm{mS})(0.32439)\approx1.19\ \mathrm{mA/V},\qquad
\frac{1}{I_{out}}\frac{\partial I_{out}}{\partial V_{DD}}\approx\frac{2(0.32439)}{0.27318\ \mathrm{V}}\approx2.37\ \mathrm{V^{-1}}.$$

乘以 $V_{DD}$ 得 $(V_{DD}/I_{out})\,\partial I_{out}/\partial V_{DD}=2V_{GS}/V_{ov}\approx7.12$。电源升高 1% 时，线性估算的电流增幅约为 7.12%。将 $V_{DD}=3.03\ \mathrm{V}$ 代入第 1 步的平方律，若器件仍在饱和区，则电流约为 $0.5363\ \mathrm{mA}$，增幅约为 7.25%。
