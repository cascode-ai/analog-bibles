# 详细步骤 - G020

由衬底掺杂和氧化层厚度计算体效应系数 $\gamma$，求出各 $V_{SB}$ 下的阈值电压，检查 $V_{DS}=2$ V 时的工作区，再在 $V_{GS}$ 扫描范围内计算平方律电流。

### 第 1 步 — 体效应系数

采用标准硅与氧化层物理常数 $\epsilon_{ox}=3.45\times10^{-13}\ \mathrm{F/cm}$、$\epsilon_{Si}=1.04\times10^{-12}\ \mathrm{F/cm}$、$q=1.6\times10^{-19}\ \mathrm C$（且 $1\,\text{Å}=10^{-8}\ \mathrm{cm}$），单位面积氧化层电容和 $\gamma$ 为

$$
C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=\frac{3.45\times10^{-13}\ \mathrm{F/cm}}{80\times10^{-8}\ \mathrm{cm}}=4.31\times10^{-7}\ \mathrm{F/cm^2},
$$
$$
\gamma=\frac{\sqrt{2q\epsilon_{Si}N_A}}{C_{ox}}=\frac{\sqrt{2(1.6\times10^{-19}\ \mathrm C)(1.04\times10^{-12}\ \mathrm{F/cm})(5\times10^{15}\ \mathrm{cm^{-3}})}}{4.31\times10^{-7}\ \mathrm{F/cm^2}}=\frac{4.08\times10^{-8}\ \mathrm{F\cdot V^{1/2}/cm^2}}{4.31\times10^{-7}\ \mathrm{F/cm^2}}=0.0946\ \mathrm{V^{1/2}}.
$$

薄氧化层和轻衬底掺杂使 $\gamma$ 很小。

### 第 2 步 — 阈值电压

源极与衬底之间的反偏使沟道下方耗尽区展宽，阈值升高：

$$
V_t=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_{SB}}-\sqrt{2\phi_f}\right),\qquad \sqrt{2\phi_f}=\sqrt{0.6\ \mathrm V}=0.775\ \mathrm{V^{1/2}}.
$$

$V_{SB}=1$ V 时：$V_t=0.6+0.0946(1.265-0.775)=0.646$ V。

| $V_{SB}$ (V) | $\sqrt{2\phi_f+V_{SB}}$ (V$^{1/2}$) | $V_t$ (V) | 偏移 (mV) |
|---|---|---|---|
| 0 | 0.775 | 0.600 | 0 |
| 0.5 | 1.049 | 0.626 | 26 |
| 1 | 1.265 | 0.646 | 46 |

### 第 3 步 — 工作区与电流

扫描中最大过驱动电压为 $2-0.6=1.4$ V，小于 $V_{DS}=2$ V，因此器件只要导通就处于饱和区。于是 $V_{GS}>V_t$ 时

$$
I_D=\frac{k'}2\frac WL(V_{GS}-V_t)^2(1+\lambda V_{DS})=\frac{1.94\ \mathrm{mA/V^2}}2(1.048)(V_{GS}-V_t)^2=1.017\ \mathrm{mA/V^2}\,(V_{GS}-V_t)^2
$$

阈值以下 $I_D=0$（忽略亚阈值导电）。$V_{SB}=0$、$V_{GS}=1.5$ V 时：$I_D=(1.017\ \mathrm{mA/V^2})(0.9\ \mathrm V)^2=0.823$ mA。

| $V_{GS}$ (V) | 1 | 1.5 | 2 |
|---|---|---|---|
| $I_D$，$V_{SB}=0$ (mA) | 0.163 | 0.823 | 1.99 |
| $I_D$，$V_{SB}=0.5$ V (mA) | 0.142 | 0.777 | 1.92 |
| $I_D$，$V_{SB}=1$ V (mA) | 0.127 | 0.741 | 1.86 |

若不计 $1+\lambda V_{DS}$ 因子，2 V 处的数值为 1.90、1.83 和 1.78 mA。

### 第 4 步 — 特性曲线

![VDS = 2 V 时 VSB = 0、0.5、1 V 的 ID–VGS 平方律曲线，分别从 0.600、0.626、0.646 V 起始](/q/G020/solution-curves.zh.svg)

三条曲线几乎是相同的抛物线，在 $V_t$ 以下为零，仅分别右移 26 mV 和 46 mV；由于 $\gamma$ 很小，体效应很弱。
