# 详细步骤 - A028

n 沟道 MOS 晶体管的零偏阈值电压公式为

$$
V_{T0}=\phi_{MS}-2\phi_F-\frac{Q_{b0}}{C_{ox}}-\frac{Q_{ss}}{C_{ox}}.
$$

其中只有单位面积栅氧化层电容 $C_{ox}=\varepsilon_{ox}/t_{ox}$ 与氧化层厚度 $t_{ox}$ 有关；$\phi_{MS}$、$\phi_F$、$Q_{b0}$ 和 $Q_{ss}$ 仅取决于掺杂浓度与氧化层-硅界面电荷。因此在室温条件（$T=300$ K，$V_t=kT/q=0.0259$ V，$n_i=1.45\times10^{10}\ \mathrm{cm^{-3}}$，$q=1.6\times10^{-19}$ C，$\varepsilon_0=8.854\times10^{-14}$ F/cm）下，先一次算出与厚度无关的各项，再对两种氧化层厚度计算两个电荷项，最后用直接表达式验证差值。

### 第 1 步 — 与 $t_{ox}$ 无关的各项

对于 p 型衬底（$N_A=3\times10^{16}\ \mathrm{cm^{-3}}$）和 $\mathrm{n}^+$ 多晶硅栅（$N_D=4\times10^{19}\ \mathrm{cm^{-3}}$），费米势分别为

$$
\phi_F(\text{衬底})=-V_t\ln\frac{N_A}{n_i}=-(0.0259\ \mathrm V)\ln\frac{3\times10^{16}}{1.45\times10^{10}}=-0.377\ \mathrm V,
$$

$$
\phi_F(\text{栅})=+V_t\ln\frac{N_D}{n_i}=(0.0259\ \mathrm V)\ln\frac{4\times10^{19}}{1.45\times10^{10}}=0.563\ \mathrm V.
$$

栅与衬底之间的功函数差及强反型表面势为

$$
\phi_{MS}=\phi_F(\text{衬底})-\phi_F(\text{栅})=-0.377\ \mathrm V-0.563\ \mathrm V=-0.940\ \mathrm V,\qquad -2\phi_F(\text{衬底})=0.753\ \mathrm V.
$$

取 $\varepsilon_{Si}=11.7\varepsilon_0=1.036\times10^{-12}$ F/cm，零偏下单位面积耗尽层电荷为

$$
Q_{b0}=-\sqrt{2q\varepsilon_{Si}N_A|-2\phi_F(\text{衬底})|}=-\sqrt{2(1.6\times10^{-19}\ \mathrm C)(1.036\times10^{-12}\ \mathrm{F/cm})(3\times10^{16}\ \mathrm{cm^{-3}})(0.753\ \mathrm V)}=-8.66\times10^{-8}\ \mathrm{C/cm^2},
$$

单位面积固定正界面电荷（$N_{ss}=10^{10}\ \mathrm{cm^{-2}}$）为

$$
Q_{ss}=qN_{ss}=(1.6\times10^{-19}\ \mathrm C)(10^{10}\ \mathrm{cm^{-2}})=1.6\times10^{-9}\ \mathrm{C/cm^2}.
$$

### 第 2 步 — 两种氧化层厚度下的阈值电压

取 $\varepsilon_{ox}=3.9\varepsilon_0=3.453\times10^{-13}$ F/cm 及 $1\ \text{Å}=10^{-8}$ cm。当 $t_{ox}=200$ Å 时，

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}=\frac{3.453\times10^{-13}\ \mathrm{F/cm}}{200\times10^{-8}\ \mathrm{cm}}=1.727\times10^{-7}\ \mathrm{F/cm^2},
$$

$$
V_{T0}=\phi_{MS}-2\phi_F(\text{衬底})-\frac{Q_{b0}}{C_{ox}}-\frac{Q_{ss}}{C_{ox}}=-0.940+0.753+0.501-0.0093=0.306\ \mathrm V.
$$

对 $t_{ox}=210$ Å（$C_{ox}=3.453\times10^{-13}/(210\times10^{-8})=1.644\times10^{-7}\ \mathrm{F/cm^2}$）重复同样计算：

| $t_{ox}$ | $C_{ox}$ ($\mathrm{F/cm^2}$) | $-Q_{b0}/C_{ox}$ | $Q_{ss}/C_{ox}$ | $V_{T0}$ |
|---|---|---|---|---|
| 200 Å | $1.727\times10^{-7}$ | 0.501 V | 0.0093 V | 0.306 V |
| 210 Å | $1.644\times10^{-7}$ | 0.526 V | 0.0097 V | 0.330 V |

### 第 3 步 — 阈值电压差值

由于 $1/C_{ox}=t_{ox}/\varepsilon_{ox}$，当 $\Delta t_{ox}=210\ \text{Å}-200\ \text{Å}=10\ \text{Å}$ 时，只有两个电荷项发生变化：

$$
\Delta V_{T0}=V_{T0}(210\ \text{Å})-V_{T0}(200\ \text{Å})=\left(-Q_{b0}-Q_{ss}\right)\frac{\Delta t_{ox}}{\varepsilon_{ox}}
=\frac{(8.66-0.16)\times10^{-8}\ \mathrm{C/cm^2}\times(10\times10^{-8}\ \mathrm{cm})}{3.453\times10^{-13}\ \mathrm{F/cm}}=0.0246\ \mathrm V.
$$

氧化层加厚 5% 使零偏阈值电压升高 $24.6$ mV（约 $25$ mV），从 $0.306$ V 增至 $0.330$ V。升高源于栅极必须通过更小的氧化层电容去平衡净电荷 $-Q_{b0}-Q_{ss}$；其中负的耗尽电荷占主导，正的界面固定电荷略有抵消。
