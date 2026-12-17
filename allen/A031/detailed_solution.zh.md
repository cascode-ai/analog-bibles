# 详细步骤 - A031

对于串联 $R$、并联接地 $C$ 的一阶低通滤波器（$H(j\omega)=1/(1+j\omega RC)$），$-3$ dB 转折频率确定了时间常数乘积 $RC$。电阻取值越大，所需电容就越小，反之亦然；因此可将两部分标称版图面积都用电阻方块数 $N$ 表示，相加后求总面积的最小值。

### 第 1 步 — 电阻值与面积

取标称方块电阻 $R_\square=50\ \Omega/\square$ 和宽度 $W=5\ \mu\mathrm{m}$，方块数为 $N=L/W$ 的多晶硅电阻的阻值、长度与版图面积分别为

$$
R=NR_\square=50N\ \Omega,\qquad
L=NW=5N\ \mu\mathrm{m},\qquad
A_R=WL=NW^2=25N\ \mu\mathrm{m}^2.
$$

### 第 2 步 — 电容值与面积

一阶 RC 低通滤波器的 $-3$ dB 频率为 $f_{-3\mathrm{dB}}=1/(2\pi RC)$。代入 $f_{-3\mathrm{dB}}=1$ MHz，

$$
C=\frac{1}{2\pi Rf_{-3\mathrm{dB}}}=\frac{1}{2\pi(50N\ \Omega)(10^6\ \mathrm{Hz})}=\frac{3.183\times10^{-9}}{N}\ \mathrm{F}.
$$

取标称单位面积电容 $C_A=2\ \mathrm{fF/\mu m^2}=2\times10^{-15}\ \mathrm{F/\mu m^2}$，MOS 电容的面积为

$$
A_C=\frac{C}{C_A}=\frac{1}{2\pi R_\square C_A f_{-3\mathrm{dB}}\,N}=\frac{3.183\times10^{-9}\ \mathrm{F}}{(2\times10^{-15}\ \mathrm{F/\mu m^2})\,N}=\frac{1.592\times10^{6}}{N}\ \mu\mathrm{m}^2.
$$

### 第 3 步 — 使总面积最小

忽略接触孔与间距时，滤波器总面积为

$$
A(N)=A_R+A_C=25N+\frac{1.592\times10^6}{N}\ \mu\mathrm{m}^2,\qquad
\frac{dA}{dN}=25-\frac{1.592\times10^6}{N^2}=0.
$$

解出 $N>0$ 得

$$
N=\frac{1}{W\sqrt{2\pi R_\square C_A f_{-3\mathrm{dB}}}}=\sqrt{\frac{1.592\times10^6}{25}}=252.3\ \text{个方块}.
$$

由于二阶导数 $d^2A/dN^2=2(1.592\times10^6)/N^3>0$，该驻点确为全局最小值。在最优点处 $25N=1.592\times10^6/N$，即电阻与电容面积相等（$A_R=A_C$），这与均值不等式对正比于 $N$ 的项和正比于 $1/N$ 的项之和求最小值的结论一致。

### 第 4 步 — 元件值与面积

| 元件 | 数值 | 面积 |
|---|---|---|
| 电阻 | $R=50\times252.3=12.62\ \mathrm{k\Omega}$（$L=1262\ \mu\mathrm{m}$） | $A_R=25\times252.3=6308\ \mu\mathrm{m}^2$（$6.31\times10^3\ \mu\mathrm{m}^2$） |
| 电容 | $C=1/(2\pi\cdot12.62\ \mathrm{k\Omega}\cdot1\ \mathrm{MHz})=12.62\ \mathrm{pF}$ | $A_C=12.62\ \mathrm{pF}/(2\ \mathrm{fF/\mu m^2})=6308\ \mu\mathrm{m}^2$（$6.31\times10^3\ \mu\mathrm{m}^2$） |

最小总面积为 $A_{\min}=A_R+A_C=1.262\times10^4\ \mu\mathrm{m}^2$（若取整数 $N=252$ 个方块，则 $R=12.60\ \mathrm{k\Omega}$，$C=12.63$ pF，$A_R=6300\ \mu\mathrm{m}^2$，$A_C=6316\ \mu\mathrm{m}^2$，总面积变化可忽略）。校核：$RC=(12.62\ \mathrm{k\Omega})(12.62\ \mathrm{pF})=159.2$ ns，$1/(2\pi\cdot159.2\ \mathrm{ns})=1.00$ MHz。
