# 详细步骤 - G344

先求二极管的直流偏置电流与小信号节点阻抗，再把正向偏置的二极管建模为增量电阻 $r_d$ 与总噪声电流源（散粒噪声加闪烁噪声）的并联，并与偏置电阻的热噪声电流共同注入输出节点阻抗，得到输出噪声电压谱密度 $S_o(f)$。闪烁噪声转折频率将双对数曲线分为低频 $1/f$ 段和高频白噪声平坦段。

### 第 1 步 — 直流偏置点与小信号节点阻抗

二极管经 $R = 20\ \mathrm{k\Omega}$ 电阻由 $+10\ \mathrm{V}$ 电源偏置到地，处于正向导通状态，正向压降 $V_D = 0.7\ \mathrm{V}$。二极管直流电流和小信号增量电阻（$V_T = kT/q = 26\ \mathrm{mV}$）为

$$
I_D=\frac{10\ \mathrm{V}-0.7\ \mathrm{V}}{20\ \mathrm{k\Omega}}=0.465\ \mathrm{mA},\qquad
r_d=\frac{kT/q}{I_D}=\frac{26\ \mathrm{mV}}{0.465\ \mathrm{mA}}=55.914\ \Omega\approx 55.9\ \Omega .
$$

对小信号噪声分析而言，$+10\ \mathrm{V}$ 电源相当于交流地，因此 $R$ 与 $r_d$ 并联在 $v_o$ 与地之间。由于忽略了二极管电容和串联电阻，输出节点阻抗在全频段均为纯阻性：

$$
r_d\parallel R=\frac{(55.914\ \Omega)(20\ \mathrm{k\Omega})}{55.914\ \Omega+20\ \mathrm{k\Omega}}=55.758\ \Omega\approx 55.8\ \Omega .
$$

### 第 2 步 — 输出噪声电压谱密度

在小信号噪声模型中，二极管由 $r_d$ 与噪声电流源 $\overline{i_d^2}/\Delta f = 2qI_D + K_1 I_D^a/f^b$（$a = b = 1$）并联表示；$r_d$ 是动态电阻而非实际物理电阻，不额外产生热噪声。$20\ \mathrm{k\Omega}$ 电阻贡献并联热噪声电流 $\overline{i_R^2}/\Delta f = 4kT/R$。由于二极管与电阻的噪声源互不相关且都流入 $r_d\parallel R$，均方噪声电流相加：

$$
S_o(f)=\frac{\overline{v_o^2}}{\Delta f}=(r_d\parallel R)^2\left[2qI_D+\frac{K_1I_D}{f}+\frac{4kT}{R}\right].
$$

计算白噪声电流谱密度分量：

$$
\begin{aligned}
2qI_D &= 2(1.6\times10^{-19}\ \mathrm{C})(0.465\ \mathrm{mA}) = 1.488\times10^{-22}\ \mathrm{A^2/Hz},\\
\frac{4kT}{R} &= \frac{1.66\times10^{-20}\ \mathrm{V\cdot C}}{20\ \mathrm{k\Omega}} = 8.30\times10^{-25}\ \mathrm{A^2/Hz}.
\end{aligned}
$$

电阻热噪声仅为 $2qI_D$ 的 $0.56\%$（占总白噪声电流 $1.4963\times10^{-22}\ \mathrm{A^2/Hz}$ 的 $0.55\%$）。定义二极管闪烁噪声转折频率 $f_c$，在该频率处闪烁项等于散粒项：

$$
\frac{K_1I_D}{f_c}=2qI_D\quad\Longrightarrow\quad
f_c=\frac{K_1}{2q}=\frac{3\times10^{-16}\ \mathrm{A}}{2(1.6\times10^{-19}\ \mathrm{C})}=937.5\ \mathrm{Hz}\approx 938\ \mathrm{Hz},
$$

由于 $a=1$，它与 $I_D$ 无关。以 $f_c$ 重写 $S_o(f)$ 得

$$
S_o(f)=(r_d\parallel R)^2\left[2qI_D\left(1+\frac{f_c}{f}\right)+\frac{4kT}{R}\right].
$$

保留未舍入中间值计算白噪声平台及 $1\ \mathrm{Hz}$ 处的闪烁噪声系数：

$$
\begin{aligned}
S_{o,\mathrm{white}} &= (55.758\ \Omega)^2(1.488\times10^{-22}+8.30\times10^{-25})\ \mathrm{A^2/Hz} = 4.652\times10^{-19}\ \mathrm{V^2/Hz},\\
S_{o,\mathrm{fl}}(1\ \mathrm{Hz}) &= (55.758\ \Omega)^2(3\times10^{-16}\ \mathrm{A})(0.465\ \mathrm{mA}) = 4.337\times10^{-16}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

提出 $S_{o,\mathrm{white}}$ 后，得到含总闪烁/白噪声转折频率 $f_{c,\mathrm{tot}} = K_1I_D/(2qI_D + 4kT/R) = 932.3\ \mathrm{Hz}$ 的精确数值式：

$$
S_o(f)=4.652\times10^{-19}\left(1+\frac{932.3\ \mathrm{Hz}}{f}\right)\ \mathrm{V^2/Hz}
\approx 4.65\times10^{-19}\left(1+\frac{938\ \mathrm{Hz}}{f}\right)\ \mathrm{V^2/Hz}.
$$

由于 $4kT/R$ 仅占白噪声的 $0.55\%$，而 $R$ 对 $r_d$ 的分流使 $(r_d\parallel R)^2$ 降低 $0.56\%$，完全忽略 $R$ 时（$2qI_D r_d^2(1+f_c/f)$）白噪声平台几乎不变（$4.652\times10^{-19}\ \mathrm{V^2/Hz}$，变化不到 $0.01\%$），$1/f$ 项仅偏大 $0.56\%$。

### 第 3 步 — 整个频带内的数值

在 $f = 1\ \mathrm{Hz}$ 处闪烁项占主导：

$$
S_o(1\ \mathrm{Hz}) = 4.337\times10^{-16}\ \mathrm{V^2/Hz} + 4.652\times10^{-19}\ \mathrm{V^2/Hz} = 4.342\times10^{-16}\ \mathrm{V^2/Hz}\approx 4.34\times10^{-16}\ \mathrm{V^2/Hz}.
$$

用同一精确表达式计算 $1\ \mathrm{Hz}$ 至 $10\ \mathrm{MHz}$ 频带内各点：

| $f$ | 1 Hz | 10 Hz | 100 Hz | 932 Hz | 1 kHz | 10 kHz | 100 kHz | 1 MHz | 10 MHz |
|---|---|---|---|---|---|---|---|---|---|
| $S_o$ ($\mathrm{V^2/Hz}$) | $4.34\times10^{-16}$ | $4.38\times10^{-17}$ | $4.80\times10^{-18}$ | $9.30\times10^{-19}$ | $8.99\times10^{-19}$ | $5.09\times10^{-19}$ | $4.70\times10^{-19}$ | $4.66\times10^{-19}$ | $4.65\times10^{-19}$ |

（在二极管闪烁/散粒转折频率 $f_c = 937.5\ \mathrm{Hz}$ 处，$S_o = 9.28\times10^{-19}\ \mathrm{V^2/Hz} \approx 9.3\times10^{-19}\ \mathrm{V^2/Hz}$。）

### 第 4 步 — 双对数曲线

低于转折频率（$f_{c,\mathrm{tot}} = 932\ \mathrm{Hz}$，$f_c = 938\ \mathrm{Hz}$）时，谱密度按 $1/f$ 下降，在双对数坐标上是斜率为 $-1$ 的直线（因 $S_o$ 为均方量，功率每十倍频程下降 $10\ \mathrm{dB}$）。在总转折频率 $932\ \mathrm{Hz}$ 处精确曲线达到白噪声平台的 2 倍，即 $9.30\times10^{-19}\ \mathrm{V^2/Hz}$（比渐近线交点高 $+3\ \mathrm{dB}$）；高于数 kHz 后趋于平坦，为 $4.65\times10^{-19}\ \mathrm{V^2/Hz}$。由于忽略了电容效应，没有高频滚降，曲线一直平坦延伸至 $10\ \mathrm{MHz}$。

![双对数坐标下 1 Hz 至 10 MHz 的输出噪声电压谱密度：从 1 Hz 处 4.34e-16 V²/Hz 开始的 1/f 直线降到 932 Hz 总转折点（二极管 938 Hz），之后平坦于 4.65e-19 V²/Hz](/q/G344/solution-curves.zh.svg)
