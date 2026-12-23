# 详细步骤 - A066

逐项计算 SPICE Level 2/3 弱反型过渡电压公式中方括号内的三项（先把 $\mathrm{COX}$ 换算为与 $\mathrm{NFS}$ 相同的面积单位），再乘以热电压 $kT/q$ 得到 $f_{ast}$，最后加到 $V_T$ 上。

### 第 1 步 — 热电压与快表面态项

$T = 300\ \mathrm{K}$ 时（取 $k = 1.3806\times10^{-23}\ \mathrm{J/K}$，$q = 1.6022\times10^{-19}\ \mathrm{C}$）：

$$
\frac{kT}{q}=\frac{(1.3806\times10^{-23}\ \mathrm{J/K})(300\ \mathrm K)}{1.6022\times10^{-19}\ \mathrm C}=25.85\ \mathrm{mV}
$$

（CODATA 精确值为 $25.852\ \mathrm{mV}$）。

由于 $\mathrm{NFS}$ 以每 $\mathrm{cm^2}$ 给出，需先把 $\mathrm{COX}$ 换算为 $\mathrm{F/cm^2}$：

$$
\mathrm{COX}=24.7\times10^{-4}\ \mathrm{F/m^2}=2.47\times10^{-7}\ \mathrm{F/cm^2}.
$$

在 SPICE Level 2/3 亚阈值模型约定中，$\mathrm{NFS}$ 虽然习惯上只标注 $\mathrm{cm^{-2}}$，但其物理量纲隐含“每伏特能带弯曲”（即 $\mathrm{cm^{-2}\,V^{-1}}$，等价于每电子伏特能量间隔的界面态密度 $\mathrm{cm^{-2}\,eV^{-1}}$）。因此单位面积表面态电容 $C_{fs} = q\cdot\mathrm{NFS}$ 的单位为 $\mathrm{C\cdot cm^{-2}\,V^{-1}} = \mathrm{F/cm^2}$，使得比值 $q\cdot\mathrm{NFS}/\mathrm{COX} = C_{fs}/C_{ox}$ 为无量纲量：

$$
\frac{q\cdot\mathrm{NFS}}{\mathrm{COX}}=\frac{(1.6022\times10^{-19}\ \mathrm C)(7\times10^{11}\ \mathrm{cm^{-2}\,V^{-1}})}{2.47\times10^{-7}\ \mathrm{F/cm^2}}=0.4541\approx 0.454.
$$

（若由 $t_{ox}=140\ \text{\AA}$ 与 $\varepsilon_{ox}=3.9\varepsilon_0$ 直接重算 $\mathrm{COX}=\varepsilon_{ox}/t_{ox}=2.467\times10^{-7}\ \mathrm{F/cm^2}$，该项为 $0.4547\approx 0.455$，不影响 $f_{ast}$ 与 $V_{ON}$ 的三位有效数字。）

### 第 2 步 — 体效应 / 耗尽层项

代入 $v_{SB}=0$、$f_s=f_n=1.0$、$\mathrm{GAMMA}=0.4\ \mathrm{V^{1/2}}$ 与 $\mathrm{PHI}=0.7\ \mathrm V$，有 $\sqrt{\mathrm{PHI}+v_{SB}}=\sqrt{0.7}\ \mathrm{V^{1/2}}\approx 0.83666\ \mathrm{V^{1/2}}$：

$$
\frac{\mathrm{GAMMA}\cdot f_s\,(\mathrm{PHI}+v_{SB})^{1/2}+f_n(\mathrm{PHI}+v_{SB})}{2(\mathrm{PHI}+v_{SB})}
=\frac{(0.4\ \mathrm{V^{1/2}})(\sqrt{0.7}\ \mathrm{V^{1/2}})+0.7\ \mathrm V}{2(0.7\ \mathrm V)}
=\frac{0.33466+0.7}{1.4}=0.7390\approx 0.739.
$$

该项反映经短沟道、窄沟道几何因子 $f_s$、$f_n$ 修正后的耗尽层电容比 $C_d/C_{ox}$：耗尽层电容与氧化层电容串联，对栅压进行分压后才作用到硅表面。（注：按题设取 $f_n = 1.0$ 会在宽沟道耗尽项 $\mathrm{GAMMA}/(2\sqrt{\mathrm{PHI}}) = 0.239$ 之上额外贡献 $f_n/2 = 0.500$；对宽沟道器件通常 $f_n \to 0$。）

### 第 3 步 — $f_{ast}$ 与 $V_{ON}$

用未舍入的中间值求和并乘以热电压：

$$
f_{ast}=25.852\ \mathrm{mV}\times(1+0.4541+0.7390)=25.852\ \mathrm{mV}\times 2.1931=56.70\ \mathrm{mV}\approx 56.7\ \mathrm{mV},
$$

$$
V_{ON}=V_T+f_{ast}=0.7\ \mathrm V+0.0567\ \mathrm V=0.7567\ \mathrm V\approx 0.757\ \mathrm V.
$$

从强反型过渡到弱反型的转变点比 $V_T$ 高约 $57\ \mathrm{mV}$。方括号的值（$\approx 2.19$）相当于亚阈值斜率因子（subthreshold slope factor）$n$：低于 $V_{ON}$ 时，$v_{GS}$ 每降低 $f_{ast} = n\,kT/q \approx 56.7\ \mathrm{mV}$，漏极电流减小为原来的 $e$ 分之一（约 $f_{ast}\ln 10 \approx 131\ \mathrm{mV/dec}$）。
