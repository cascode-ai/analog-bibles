# 详细步骤 - A025

在室温（$T = 300\ \mathrm{K}$）下逐项计算 MOS 晶体管的阈值电压表达式：先由 p 型衬底与 $\mathrm{n}^+$ 硅栅的费米势求栅-衬底功函数差 $\phi_{MS}$；再通过单位面积氧化层电容 $C_{ox}$ 将零偏耗尽电荷 $Q_{b0}$ 和界面正电荷 $Q_{ss}$ 折算为电压项，求得零偏阈值电压 $V_{T0}$；最后由体效应项计入 $V_{SB} = 2\ \mathrm{V}$ 的影响。

取室温下硅器件常用物理常数：$V_t = kT/q = 0.0259\ \mathrm{V}$，$n_i = 1.45\times10^{10}\ \mathrm{cm^{-3}}$，$q = 1.6\times10^{-19}\ \mathrm{C}$，$\varepsilon_0 = 8.854\times10^{-14}\ \mathrm{F/cm}$，$\varepsilon_{ox} = 3.9\varepsilon_0$，$\varepsilon_{Si} = 11.7\varepsilon_0 = 1.036\times10^{-12}\ \mathrm{F/cm}$。

### 第 1 步 — 费米势与功函数差 $\phi_{MS}$

对 p 型衬底（$N_A = 3\times10^{16}\ \mathrm{cm^{-3}}$）应用 $\phi_{Fp} = -V_t\ln(N_A/n_i)$，对 $\mathrm{n}^+$ 多晶硅栅（$N_D = 4\times10^{19}\ \mathrm{cm^{-3}}$）按 Allen 例 2.3-1 的玻尔兹曼公式应用 $\phi_{Fn} = V_t\ln(N_D/n_i)$（与简并近似下的半禁带宽度 $\approx 0.55\text{–}0.56\ \mathrm{V}$ 十分接近）：

$$
\phi_F(\text{衬底}) = -(0.0259\ \mathrm{V})\ln\!\left(\frac{3\times10^{16}}{1.45\times10^{10}}\right) = -0.3767\ \mathrm{V} \approx -0.377\ \mathrm{V},
$$

$$
\phi_F(\text{栅}) = (0.0259\ \mathrm{V})\ln\!\left(\frac{4\times10^{19}}{1.45\times10^{10}}\right) = 0.5630\ \mathrm{V} \approx 0.563\ \mathrm{V}.
$$

栅-衬底功函数差为

$$
\phi_{MS} = \phi_F(\text{衬底}) - \phi_F(\text{栅}) = -0.3767\ \mathrm{V} - 0.5630\ \mathrm{V} = -0.9397\ \mathrm{V} \approx -0.940\ \mathrm{V}.
$$

强反型所需的零偏表面能带弯曲量为 $-2\phi_F(\text{衬底}) = 2|\phi_F| = 0.7533\ \mathrm{V} \approx 0.753\ \mathrm{V}$。

### 第 2 步 — 单位面积氧化层电容

将氧化层厚度换算为厘米单位：$t_{ox} = 200\ \text{\AA} = 200\times10^{-8}\ \mathrm{cm}$（$1\ \text{\AA} = 10^{-8}\ \mathrm{cm}$），得

$$
C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9(8.854\times10^{-14}\ \mathrm{F/cm})}{200\times10^{-8}\ \mathrm{cm}} = 1.7265\times10^{-7}\ \mathrm{F/cm^2} \approx 1.727\times10^{-7}\ \mathrm{F/cm^2}.
$$

### 第 3 步 — 耗尽电荷项与界面电荷项

源-衬底零偏时，强反型对应的单位面积耗尽电荷为

$$
Q_{b0} = -\sqrt{2q\varepsilon_{Si}N_A(2|\phi_F|)}
= -\sqrt{2(1.6\times10^{-19}\ \mathrm{C})(1.036\times10^{-12}\ \mathrm{F/cm})(3\times10^{16}\ \mathrm{cm^{-3}})(0.7533\ \mathrm{V})}
= -8.655\times10^{-8}\ \mathrm{C/cm^2},
$$

折算到栅压的贡献为

$$
-\frac{Q_{b0}}{C_{ox}} = \frac{8.655\times10^{-8}\ \mathrm{C/cm^2}}{1.7265\times10^{-7}\ \mathrm{F/cm^2}} = 0.5013\ \mathrm{V} \approx 0.501\ \mathrm{V}.
$$

界面正离子面密度 $N_{ss} = 10^{10}\ \mathrm{cm^{-2}}$ 对应的固定界面电荷为 $Q_{ss} = qN_{ss}$，其折算电压为

$$
\frac{Q_{ss}}{C_{ox}} = \frac{qN_{ss}}{C_{ox}} = \frac{(1.6\times10^{-19}\ \mathrm{C})(10^{10}\ \mathrm{cm^{-2}})}{1.7265\times10^{-7}\ \mathrm{F/cm^2}} = 0.0093\ \mathrm{V}.
$$

### 第 4 步 — 零偏阈值 $V_{T0}$ 与体效应系数 $\gamma$

合并四项贡献（求和前保留四位小数以避免舍入误差）：

$$
V_{T0} = \phi_{MS} - 2\phi_F - \frac{Q_{b0}}{C_{ox}} - \frac{Q_{ss}}{C_{ox}}
= (-0.9397 + 0.7533 + 0.5013 - 0.0093)\ \mathrm{V} = 0.3057\ \mathrm{V} \approx 0.306\ \mathrm{V}.
$$

体效应系数为

$$
\gamma = \frac{\sqrt{2q\varepsilon_{Si}N_A}}{C_{ox}}
= \frac{\sqrt{2(1.6\times10^{-19})(1.036\times10^{-12})(3\times10^{16})}\ \mathrm{C\,cm^{-2}\,V^{-1/2}}}{1.7265\times10^{-7}\ \mathrm{F/cm^2}}
= 0.5776\ \mathrm{V^{1/2}} \approx 0.578\ \mathrm{V^{1/2}}.
$$

### 第 5 步 — $V_{SB} = 2\ \mathrm{V}$ 时的阈值电压

代入 $V_{SB} = 2\ \mathrm{V}$ 时的含体效应阈值公式：

$$
\begin{aligned}
V_T &= V_{T0} + \gamma\left(\sqrt{2|\phi_F| + V_{SB}} - \sqrt{2|\phi_F|}\right)\\
&= 0.3057\ \mathrm{V} + (0.5776\ \mathrm{V^{1/2}})\left(\sqrt{0.7533 + 2}\ \mathrm{V^{1/2}} - \sqrt{0.7533}\ \mathrm{V^{1/2}}\right)\\
&= 0.3057\ \mathrm{V} + (0.5776\ \mathrm{V^{1/2}})(1.6593 - 0.8679)\ \mathrm{V^{1/2}}\\
&= 0.3057\ \mathrm{V} + 0.4571\ \mathrm{V} = 0.7628\ \mathrm{V} \approx 0.763\ \mathrm{V}.
\end{aligned}
$$

$2\ \mathrm{V}$ 的源-衬底反向偏压使阈值电压升高 $0.457\ \mathrm{V}$，从 $0.306\ \mathrm{V}$ 增大到 $0.763\ \mathrm{V}$。此处界面正电荷仅使阈值降低 $9.3\ \mathrm{mV}$，起主导作用的是栅-衬底功函数差与衬底耗尽电荷。
