# 详细步骤 - G369

当 $R_S=200$ kΩ 时，噪声系数由流经源电阻的 $Q_1$ 基极电流噪声决定。闪烁噪声使该电流噪声在低频按 $1/f$ 增大。先求出使点噪声系数为 20 dB 的电流噪声谱密度，再解出频率。

### 第 1 步 — 该级的噪声源

按题意忽略 $R_S$ 上的直流压降，对称直流偏置回路从接地基极出发，经 $V_{BE(\text{on})}=0.7\ \mathrm V$、流过 $I_E=I_{EE}/2$ 的发射极电阻 $R_E=500\ \Omega$ 以及流过 $I_{EE}$ 的尾电阻 $R_{EE}=100\ \mathrm{k\Omega}$ 接至 $-10\ \mathrm V$。尾电流 $I_{EE}$ 对应的等效回路电阻为 $R_{EE}+R_E/2=100.25\ \mathrm{k\Omega}$，因此

$$
I_{EE}=\frac{10\ \mathrm V-0.7\ \mathrm V}{R_{EE}+R_E/2}=\frac{9.3\ \mathrm V}{100.25\ \mathrm{k\Omega}}=92.8\ \mu\mathrm A,\qquad
I_E=\frac{I_{EE}}{2}=46.4\ \mu\mathrm A.
$$

由 $\beta=100$，每个晶体管的集电极与基极偏置电流为

$$
I_C=\frac{\beta}{\beta+1}I_E=\frac{100}{101}(46.4\ \mu\mathrm A)=45.9\ \mu\mathrm A,\qquad
I_B=\frac{I_E}{\beta+1}=0.459\ \mu\mathrm A,
$$

故基极白噪声（散粒噪声）为 $2qI_B=1.47\times10^{-25}\ \mathrm{A^2/Hz}$，跨导为 $g_m=I_C/(kT/q)=45.9\ \mu\mathrm A/26\ \mathrm{mV}=1.77\ \mathrm{mS}$（$1/g_m=566\ \Omega$，$1/(2g_m)=283\ \Omega$）。

对于等效输入噪声电压，每半电路贡献基极电阻热噪声 $4kTr_b$、发射极电阻热噪声 $4kTR_E$ 以及折算至基极的集电极散粒噪声 $4kT/(2g_m)$；两只集电极负载电阻 $R_C=20\ \mathrm{k\Omega}$ 经差模增益 $|A_d|\approx R_C/(R_E+1/g_m)$ 折算至输入端贡献 $2\cdot4kT(R_E+1/g_m)^2/R_C$。合并两半电路得到等效输入噪声电阻

$$
R_{eq}\approx2\!\left[r_b+R_E+\frac{1}{2g_m}+\frac{(R_E+1/g_m)^2}{R_C}\right]
=2(200+500+283+57)\ \Omega=2.08\ \mathrm{k\Omega},
$$

因此 $\overline{v_i^2}/\Delta f\approx4kTR_{eq}=3.45\times10^{-17}\ \mathrm{V^2/Hz}$。计入闪烁噪声后，输入电流噪声源变为

$$
\frac{\overline{i_i^2}}{\Delta f}=2qI_B\left(1+\frac{f_a}{f}\right),\qquad f_a=10\ \mathrm{kHz}.
$$

$Q_2$ 的基极电流噪声只经 $r_{b2}$ 流入接地的基极，经发射极电阻通路到达输出的闪烁分量也可以忽略，因此只有流经 $R_S$ 的 $Q_1$ 基极电流噪声起作用。

### 第 2 步 — NF = 20 dB 所需的电流噪声

NF = 20 dB 即 $F=100$。由

$$
F=1+\frac{\overline{v_i^2}+\overline{i_i^2}R_S^2}{4kTR_S\,\Delta f}=100,
$$

$$
\frac{\overline{i_i^2}}{\Delta f}=\frac{99\cdot4kTR_S-\overline{v_i^2}/\Delta f}{R_S^2}
=\frac{99(1.66\times10^{-20}\ \mathrm{V\cdot C})(200\ \mathrm{k\Omega})-3.45\times10^{-17}\ \mathrm{V^2/Hz}}{(200\ \mathrm{k\Omega})^2}
=\frac{3.286\times10^{-13}\ \mathrm{V^2/Hz}}{4\times10^{10}\ \Omega^2}
=8.22\times10^{-24}\ \mathrm{A^2/Hz}.
$$

电压噪声源只占分子的 0.01%。

### 第 3 步 — 频率

用未舍入的中间值（$8.216\times10^{-24}\ \mathrm{A^2/Hz}$ 与 $1.470\times10^{-25}\ \mathrm{A^2/Hz}$）计算：

$$
1+\frac{f_a}{f}=\frac{8.216\times10^{-24}\ \mathrm{A^2/Hz}}{1.470\times10^{-25}\ \mathrm{A^2/Hz}}=55.9
\quad\Longrightarrow\quad
f=\frac{10\ \mathrm{kHz}}{54.9}\approx182\ \mathrm{Hz}\ (\approx180\ \mathrm{Hz}).
$$

（若采用 $I_C\approx I_E=46.4\ \mu\mathrm A$ 的近似，则 $2qI_B=1.48\times10^{-25}\ \mathrm{A^2/Hz}$，得 $f\approx184\ \mathrm{Hz}$，偏差在 1% 以内。）

低于约 180 Hz 时点噪声系数超过 20 dB。作为对比，在远高于 $f_a$、可忽略闪烁噪声的频率下，

$$
F_{\mathrm{HF}}=1+\frac{R_{eq}}{R_S}+\frac{2qI_B\,R_S}{4kT}
=1+\frac{2.08\ \mathrm{k\Omega}}{200\ \mathrm{k\Omega}}+\frac{(1.47\times10^{-25}\ \mathrm{A^2/Hz})(200\ \mathrm{k\Omega})}{1.66\times10^{-20}\ \mathrm{V\cdot C}}
=1+0.010+1.77=2.78\approx2.8\quad(4.4\ \mathrm{dB}),
$$

因此在 180 Hz 处基极电流闪烁噪声使噪声系数升高 15 dB 以上。
