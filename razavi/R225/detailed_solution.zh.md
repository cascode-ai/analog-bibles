# 详细步骤 - R225

**思路：** 先求产生题给电流所需的栅压，再确定能提供该栅压的电阻比。

### 第 1 步 — 求所需栅压

源极和衬底均接地，因此 $V_{GS}=V_G$，并可直接使用题给的 $V_{TH}$。$M_1$ 饱和且 $\lambda=0$ 时，

$$I_{out}=\tfrac12\mu_n C_{ox}(W/L)V_{ov}^{2},\qquad V_{ov}=V_{GS}-V_{TH}.$$

器件导通时取正根。由有效尺寸得 $W/L=50/0.5=100$，所以 $\mu_nC_{ox}(W/L)=(134\ \mu\mathrm{A/V^2})(100)=13.4\ \mathrm{mA/V^2}$。

$$V_{ov}=\sqrt{\frac{2I_{out}}{\mu_nC_{ox}(W/L)}}=\sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}}\approx0.273\ \mathrm{V},\qquad
V_{GS}=V_{TH}+V_{ov}\approx0.973\ \mathrm{V}.$$

### 第 2 步 — 求电阻比并验证模型条件

栅极不取直流电流，因此 $R_1$ 和 $R_2$ 的电流相同。上臂 $R_1$ 的压降为 $V_{DD}-V_{GS}$，下臂 $R_2$ 的压降为 $V_{GS}$。由欧姆定律得

$$\frac{R_2}{R_1+R_2}=\frac{V_{GS}}{V_{DD}}\approx0.324,\qquad
\frac{R_2}{R_1}=\frac{V_{GS}}{V_{DD}-V_{GS}}\approx
\frac{0.973\ \mathrm{V}}{3\ \mathrm{V}-0.973\ \mathrm{V}}\approx0.480.$$

将该电阻比代回分压关系，得到 $V_{GS}\approx0.973\ \mathrm{V}$，进而得到 $I_{out}\approx0.500\ \mathrm{mA}$。过驱动电压为正，器件导通。饱和还要求 $V_{DS}\ge V_{ov}\approx0.273\ \mathrm{V}$，题设假定漏极电压满足此条件。

**常见错误：** 分压比例的分子应取下臂电阻 $R_2$。若令 $V_{GS}=V_{TH}$，在此模型中电流为零。
