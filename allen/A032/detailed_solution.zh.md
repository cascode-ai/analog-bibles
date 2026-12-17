# 详细步骤 - A032

版图一旦确定，电阻方块数 $N$ 和电容面积 $A_C$ 便不再变化；随工艺容差波动的只有方块电阻 $R_\square$ 和单位面积电容 $C_A$。由于一阶 RC 低通滤波器的 $-3$ dB 转折频率与乘积 $RC$ 成反比，其极值出现在两个相互独立的容差使 $RC$ 朝同一方向偏离时。

### 第 1 步 — 转折频率的变化规律

对于串联 $R$、并联接地 $C$ 的低通滤波器，

$$
f_{-3\mathrm{dB}}=\frac{1}{2\pi RC},\qquad R=NR_\square,\qquad C=A_CC_A.
$$

$N$ 和 $A_C$ 已按标称值 $R_{\square,\mathrm{nom}}=50\ \Omega/\square$、$C_{A,\mathrm{nom}}=2\ \mathrm{fF/\mu m^2}$ 确定为 $f_{\mathrm{nom}}=1/(2\pi R_{\mathrm{nom}}C_{\mathrm{nom}})=1$ MHz，因此 $R/R_{\mathrm{nom}}=R_\square/R_{\square,\mathrm{nom}}$、$C/C_{\mathrm{nom}}=C_A/C_{A,\mathrm{nom}}$，从而

$$
f_{-3\mathrm{dB}}=f_{\mathrm{nom}}\,\frac{R_{\mathrm{nom}}}{R}\cdot\frac{C_{\mathrm{nom}}}{C}=f_{\mathrm{nom}}\,\frac{R_{\square,\mathrm{nom}}}{R_\square}\cdot\frac{C_{A,\mathrm{nom}}}{C_A},\qquad f_{\mathrm{nom}}=1\ \mathrm{MHz}.
$$

电阻独立变化 $\pm 30\%$（$R_\square = 35\sim 65\ \Omega/\square$），电容独立变化 $\pm 10\%$（$C_A = 1.8\sim 2.2\ \mathrm{fF/\mu m^2}$）。

### 第 2 步 — 最高 $-3$ dB 频率

当 $R$ 和 $C$ 同时取容差下限，即 $R=0.7R_{\mathrm{nom}}$、$C=0.9C_{\mathrm{nom}}$ 时，转折频率达到最大值：

$$
f_{\max}=\frac{f_{\mathrm{nom}}}{(1-0.30)(1-0.10)}=\frac{1\ \mathrm{MHz}}{(0.7)(0.9)}=\frac{1\ \mathrm{MHz}}{0.63}=1.587\ \mathrm{MHz}\approx 1.59\ \mathrm{MHz}.
$$

### 第 3 步 — 最低 $-3$ dB 频率

当 $R$ 和 $C$ 同时取容差上限，即 $R=1.3R_{\mathrm{nom}}$、$C=1.1C_{\mathrm{nom}}$ 时，转折频率达到最小值：

$$
f_{\min}=\frac{f_{\mathrm{nom}}}{(1+0.30)(1+0.10)}=\frac{1\ \mathrm{MHz}}{(1.3)(1.1)}=\frac{1\ \mathrm{MHz}}{1.43}=0.699\ \mathrm{MHz}\approx 0.70\ \mathrm{MHz}.
$$

### 第 4 步 — 物理意义与校核

最坏情况下的 $-3$ dB 频率范围为 $0.70$–$1.59$ MHz，相对标称值 $1$ MHz 偏移 $-30.1\%$ 至 $+58.7\%$；由于 $f_{-3\mathrm{dB}}$ 与 $RC$ 成反比，上下偏移并不对称。注意该结果仅取决于标称转折频率与两项相对容差，而与实现 $R_{\mathrm{nom}}C_{\mathrm{nom}}=1/(2\pi\cdot 1\ \mathrm{MHz})=159.2$ ns 所选的具体阻容分配无关（例如任取 $R_{\mathrm{nom}}=12.62\ \mathrm{k\Omega}$、$C_{\mathrm{nom}}=12.62$ pF，下限为 $R_{\min}=8.83\ \mathrm{k\Omega}$、$C_{\min}=11.35$ pF，代入 $1/[2\pi(8.83\ \mathrm{k\Omega})(11.35\ \mathrm{pF})]$ 同样得到 $1.59$ MHz）。由此可见，在集成 CMOS 工艺中绝对 RC 时间常数的离散度较大，因此精密集成滤波器通常依赖同类元件的比值或有源调谐。
