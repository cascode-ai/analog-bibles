# 详细步骤 - A029

在室温条件（$T=300$ K，$V_t=kT/q=0.0259$ V，$n_i=1.45\times10^{10}\ \mathrm{cm^{-3}}$，$q=1.6\times10^{-19}$ C，$\varepsilon_0=8.854\times10^{-14}$ F/cm）下，逐项计算 n 沟道 MOS 晶体管的零偏阈值电压 $V_{T0}=\phi_{MS}-2\phi_F-Q_{b0}/C_{ox}-Q_{ss}/C_{ox}$ 和体效应系数 $\gamma=\sqrt{2q\varepsilon_{Si}N_A}/C_{ox}$：先由掺杂浓度求费米势与功函数差，由氧化层厚度求单位面积栅氧电容，经 $C_{ox}$ 把耗尽电荷和界面电荷换算为电压，最后计算 $\gamma$。

### 第 1 步 — 费米势与 $\phi_{MS}$

对于 p 型衬底（$N_A=7\times10^{16}\ \mathrm{cm^{-3}}$）和 $\mathrm{n}^+$ 硅栅（$N_D=1\times10^{19}\ \mathrm{cm^{-3}}$），

$$
\phi_F(\text{衬底})=-V_t\ln\frac{N_A}{n_i}=-(0.0259\ \mathrm V)\ln\frac{7\times10^{16}}{1.45\times10^{10}}=-0.399\ \mathrm V,
$$

$$
\phi_F(\text{栅})=+V_t\ln\frac{N_D}{n_i}=(0.0259\ \mathrm V)\ln\frac{1\times10^{19}}{1.45\times10^{10}}=0.527\ \mathrm V,
$$

$$
\phi_{MS}=\phi_F(\text{衬底})-\phi_F(\text{栅})=-0.399\ \mathrm V-0.527\ \mathrm V=-0.926\ \mathrm V,\qquad -2\phi_F(\text{衬底})=0.797\ \mathrm V.
$$

### 第 2 步 — 氧化层电容

取 $\varepsilon_{ox}=3.9\varepsilon_0$ 及 $t_{ox}=200\ \text{Å}=200\times10^{-8}$ cm，

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}=\frac{3.9(8.854\times10^{-14}\ \mathrm{F/cm})}{200\times10^{-8}\ \mathrm{cm}}=1.727\times10^{-7}\ \mathrm{F/cm^2}.
$$

### 第 3 步 — 电荷项

取 $\varepsilon_{Si}=11.7\varepsilon_0=1.036\times10^{-12}$ F/cm，零偏下单位面积耗尽层电荷为

$$
Q_{b0}=-\sqrt{2q\varepsilon_{Si}N_A\,2|\phi_F(\text{衬底})|}
=-\sqrt{2(1.6\times10^{-19}\ \mathrm C)(1.036\times10^{-12}\ \mathrm{F/cm})(7\times10^{16}\ \mathrm{cm^{-3}})(0.797\ \mathrm V)}
=-1.36\times10^{-7}\ \mathrm{C/cm^2},
$$

故 $-Q_{b0}/C_{ox}=0.788$ V。单位面积正界面电荷（$N_{ss}=10^{10}\ \mathrm{cm^{-2}}$）给出 $Q_{ss}=qN_{ss}=(1.6\times10^{-19}\ \mathrm C)(10^{10}\ \mathrm{cm^{-2}})=1.6\times10^{-9}\ \mathrm{C/cm^2}$，对应 $Q_{ss}/C_{ox}=0.0093$ V。

### 第 4 步 — 零偏阈值电压

$$
V_{T0}=\phi_{MS}-2\phi_F(\text{衬底})-\frac{Q_{b0}}{C_{ox}}-\frac{Q_{ss}}{C_{ox}}
=-0.926+0.797+0.788-0.0093=0.650\ \mathrm V.
$$

### 第 5 步 — 体效应系数

$$
\gamma=\frac{\sqrt{2q\varepsilon_{Si}N_A}}{C_{ox}}
=\frac{\sqrt{2(1.6\times10^{-19})(1.036\times10^{-12})(7\times10^{16})}\ \mathrm{C\,cm^{-2}V^{-1/2}}}{1.727\times10^{-7}\ \mathrm{F/cm^2}}
=\frac{1.523\times10^{-7}}{1.727\times10^{-7}}\ \mathrm{V^{1/2}}=0.882\ \mathrm{V^{1/2}}.
$$

与衬底掺杂较轻的 $3\times10^{16}\ \mathrm{cm^{-3}}$ 情形相比（相同氧化层 $t_{ox}=200$ Å、$N_D=4\times10^{19}\ \mathrm{cm^{-3}}$ 下 $V_{T0}\approx0.31$ V，$\gamma\approx0.58\ \mathrm{V^{1/2}}$），更重的衬底掺杂使两个参数均增大：耗尽电荷大小大致按 $\sqrt{N_A}$ 增长（栅掺杂略低也使 $\phi_{MS}$ 上移 $36$ mV），而 $\gamma$ 严格按 $\sqrt{N_A}$ 变化。
