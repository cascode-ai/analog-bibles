# 详细步骤 - G347

未旁路的发射极电阻 $R_E$ 构成串联反馈。先求小信号参数和单个晶体管的等效输入噪声源 $(v_{ia}, i_{ia})$，再利用电流源拆分与跨接在 $R_E$ 两端的诺顿-戴维南等效变换将 $R_E$ 与 $i_{ia}$ 折算到放大器输入端；随后计算数值、计入集电极负载 $R_L$ 的贡献，并由包含全部物理噪声源的小信号精确解加以核验。

### 第 1 步 — 小信号参数与输入电阻

采用混合 $\pi$ 模型（忽略厄利效应，取 $r_o \to \infty$，忽略闪烁噪声和电容效应），在 $I_C=0.5$ mA、$\beta=100$、$r_b=100\ \Omega$、$R_E=1$ kΩ、$kT/q=26$ mV 条件下，

$$
g_m=\frac{I_C}{kT/q}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.23\ \mathrm{mS}\ (\approx19.2\ \mathrm{mS}),\qquad
\frac{1}{g_m}=52\ \Omega,\qquad
\frac{1}{2g_m}=26\ \Omega,
$$

$$
r_\pi=\frac{\beta}{g_m}=5.2\ \mathrm{k\Omega},\qquad I_B=\frac{I_C}{\beta}=5\ \mu\mathrm A.
$$

小信号输入电阻为

$$
R_{\mathrm{in}}=r_b+r_\pi+(\beta+1)R_E=0.1+5.2+101\ \mathrm{k\Omega}=106.3\ \mathrm{k\Omega}\approx106\ \mathrm{k\Omega},
$$

大于 $100$ kΩ，符合设计意图。

### 第 2 步 — 晶体管本身的等效输入噪声源

对于单个 BJT（输入端口位于外基极 $B$ 与发射极 $E$ 之间，暂不计负载 $R_L$），相互独立的物理噪声源包括基区电阻热噪声 $\overline{v_b^2}/\Delta f=4kTr_b$、基极散粒噪声 $\overline{i_b^2}/\Delta f=2qI_B$ 和集电极散粒噪声 $\overline{i_c^2}/\Delta f=2qI_C$。将其折算到无噪声晶体管的基极-发射极输入端口（$B$ 与 $E$ 短路求 $v_{ia}$，$B$ 开路求 $i_{ia}$；取 $v_{ia}$ 串联于基极、$i_{ia}$ 由 $E$ 指向 $B$），可得精确瞬时关系：

$$
v_{ia}=v_b-i_b r_b+i_c\left(\frac{1}{g_m}+\frac{r_b}{\beta}\right),\qquad
i_{ia}=-i_b+\frac{i_c}{\beta}.
$$

由于 $r_b/\beta=1\ \Omega\ll1/g_m=52\ \Omega$、$2qI_Br_b^2=1.60\times10^{-20}\ \mathrm{V^2/Hz}\ll4kTr_b=1.66\times10^{-18}\ \mathrm{V^2/Hz}$，且 $2qI_C/g_m^2=2qI_C(kT/qI_C)^2=4kT/(2g_m)$，裸晶体管的等效输入噪声谱密度为

$$
\frac{\overline{v_{ia}^2}}{\Delta f}\approx4kT\left(r_b+\frac{1}{2g_m}\right),\qquad
\frac{\overline{i_{ia}^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right)\approx2qI_B.
$$

因为 $v_{ia}$ 与 $i_{ia}$ 均含有 $i_b$ 和 $i_c$，两者存在部分相关性。

### 第 3 步 — 加入发射极电阻

将 $R_E$ 及其串联热噪声电压源 $\overline{v_{RE}^2}/\Delta f=4kTR_E$ 留在发射极支路。由于裸晶体管的输入端口位于基极 $B$ 与发射极 $E$ 之间，电流噪声源 $i_{ia}$ 接在 $E$ 与 $B$ 之间。

将由 $E$ 指向 $B$ 的电流源 $i_{ia}$ 经地节点拆分为两个相同的串联电流源：
1. 一支由地指向 $B$，直接跨接在整级放大器的输入端口两端；
2. 另一支由 $E$ 指向地，直接与 $R_E$ 并联。

对并联支路（$i_{ia}\parallel R_E$）作精确的诺顿-戴维南等效变换，可在 $R_E$ 支路中得到与 $v_{RE}$ 串联的等效电压源 $i_{ia}R_E$。在 $r_o\to\infty$ 时，晶体管的集电极电流仅取决于 $v_\pi$，因而仅取决于基极输入电位与 $R_E$ 下端电位之差；发射极支路中的任意串联电压源对基极-发射极回路的作用都与在基极输入端串联等幅电压源完全等价（且输入开路时无基极电流，它们对开路输出噪声无贡献）。因此在暂不计 $R_L$ 时，精确的瞬时等效输入噪声源满足

$$
v_i=v_{ia}+i_{ia}R_E-v_{RE},\qquad i_i=i_{ia}.
$$

忽略 $v_{ia}$ 与 $i_{ia}$ 之间较小的相关性（第 5 步中定量核验）以及 $I_C/\beta^2$ 项（仅占 $I_B$ 的 $1\%$），得到

$$
\frac{\overline{v_i^2}}{\Delta f}\approx\frac{\overline{v_{ia}^2}}{\Delta f}+\frac{\overline{i_{ia}^2}}{\Delta f}R_E^2+4kTR_E\approx4kT\left(r_b+\frac{1}{2g_m}+R_E\right)+2qI_BR_E^2,\qquad
\frac{\overline{i_i^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right)\approx2qI_B.
$$

发射极电阻并不会把等效输入噪声电压除以 $1+g_mR_E$：串联反馈使信号增益和裸晶体管的噪声增益按相同比例降低，因此折算到输入端的噪声只会增加 $R_E$ 的热噪声与 $i_{ia}R_E$ 项。

### 第 4 步 — 数值计算

使用未舍入的中间值（$1/2g_m=26\ \Omega$，$I_B=5\ \mu\mathrm A$）：

$$
\begin{aligned}
4kT\left(r_b+\frac{1}{2g_m}+R_E\right)&=(1.66\times10^{-20}\ \mathrm{V\cdot C})(100+26+1000)\ \Omega=1.869\times10^{-17}\ \mathrm{V^2/Hz},\\
2qI_BR_E^2&=2(1.6\times10^{-19}\ \mathrm C)(5\ \mu\mathrm A)(1\ \mathrm{k\Omega})^2=1.60\times10^{-18}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_i^2}}{\Delta f}&\approx2.03\times10^{-17}\ \mathrm{V^2/Hz}\approx2.0\times10^{-17}\ \mathrm{V^2/Hz}\quad(\approx4.5\ \mathrm{nV/\sqrt{Hz}}),\\
\frac{\overline{i_i^2}}{\Delta f}&\approx2(1.6\times10^{-19}\ \mathrm C)(5\ \mu\mathrm A)=1.60\times10^{-24}\ \mathrm{A^2/Hz}\quad(\approx1.3\ \mathrm{pA/\sqrt{Hz}}).
\end{aligned}
$$

（若保留 $I_C/\beta^2=0.05\ \mu\mathrm A$，则 $\overline{i_i^2}/\Delta f=1.62\times10^{-24}\ \mathrm{A^2/Hz}$，即 $1.27\ \mathrm{pA/\sqrt{Hz}}$。）仅 $R_E$ 的热噪声一项就达 $4kTR_E=1.66\times10^{-17}\ \mathrm{V^2/Hz}$，是最大的单项（约占该 $2.03\times10^{-17}\ \mathrm{V^2/Hz}$ 估算值的 $82\%$，占下文精确总值的 $73\%$）。

### 第 5 步 — 负载贡献与小信号精确核验

发射极负反馈把电压增益降到

$$
|A_v|=\frac{\beta R_L}{r_b+r_\pi+(\beta+1)R_E}=\frac{100\times10\ \mathrm{k\Omega}}{106.3\ \mathrm{k\Omega}}=9.41
\quad\left(\approx\frac{R_L}{R_E+1/g_m}=\frac{10\ \mathrm{k\Omega}}{1.052\ \mathrm{k\Omega}}=9.51\right).
$$

将 10-kΩ 负载的热噪声电流 $\overline{i_{RL}^2}/\Delta f=4kT/R_L$（输出噪声电压谱密度 $4kTR_L$）折算到输入端，增加 $4kTR_L/A_v^2=4kT(113\ \Omega)=1.88\times10^{-18}\ \mathrm{V^2/Hz}$（用近似增益 $9.51$ 时为 $4kT(111\ \Omega)=1.84\times10^{-18}\ \mathrm{V^2/Hz}$），相对 $2.03\times10^{-17}\ \mathrm{V^2/Hz}$ 约增加 $9\%$，使忽略相关时的总值升至 $\approx2.21\times10^{-17}\ \mathrm{V^2/Hz}$（$\approx2.2\times10^{-17}\ \mathrm{V^2/Hz}$）。在输入开路的等效噪声电流中，$R_L$ 仅贡献 $4kT/(\beta^2 R_L)=1.66\times10^{-28}\ \mathrm{A^2/Hz}$（约 $0.01\%$），完全可忽略。

在输入短路条件下直接计入全部五个独立物理噪声源（$v_b$、$v_{RE}$、$i_b$、$i_c$、$i_{RL}$）求解小信号电路，得到精确闭式表达式：

$$
\frac{\overline{v_i^2}}{\Delta f}=4kT(r_b+R_E)+2qI_B(r_b+R_E)^2+2qI_C\left(\frac{1}{g_m}+\frac{r_b+R_E}{\beta}\right)^2+\frac{4kT}{R_L}\left(R_E+\frac{1}{g_m}+\frac{r_b+R_E}{\beta}\right)^2.
$$

逐项代入数值：

$$
\begin{aligned}
\frac{\overline{v_i^2}}{\Delta f}&=1.826\times10^{-17}+1.936\times10^{-18}+6.35\times10^{-19}+1.876\times10^{-18}\\
&=2.271\times10^{-17}\ \mathrm{V^2/Hz}\approx2.27\times10^{-17}\ \mathrm{V^2/Hz}\quad(\approx4.8\ \mathrm{nV/\sqrt{Hz}}),
\end{aligned}
$$

且 $\overline{i_i^2}/\Delta f=2q(I_B+I_C/\beta^2)+4kT/(\beta^2R_L)=1.616\times10^{-24}\ \mathrm{A^2/Hz}\approx1.6\times10^{-24}\ \mathrm{A^2/Hz}$。精确值 $2.271\times10^{-17}$ 与忽略相关时的 $2.213\times10^{-17}\ \mathrm{V^2/Hz}$ 之间 $+5.8\times10^{-19}\ \mathrm{V^2/Hz}$ 的差值，主要来自 $v_{ia}$ 与 $i_{ia}$ 之间的正相关项 $2R_E\,\overline{v_{ia}i_{ia}}/\Delta f$：其中最大部分来自基极散粒噪声实际流经 $r_b+R_E$ 而非仅 $R_E$（交叉项 $2r_b R_E\cdot2qI_B=3.20\times10^{-19}\ \mathrm{V^2/Hz}$，加上 $r_b^2\cdot2qI_B=0.16\times10^{-19}$），其次是集电极散粒噪声的相关项（$2R_E(1/g_m+r_b/\beta)(2qI_C/\beta)=1.70\times10^{-19}\ \mathrm{V^2/Hz}$，加上其余二阶小项合计 $0.34\times10^{-19}$），以及负载项精确增益与近似增益的微小差别（$0.39\times10^{-19}\ \mathrm{V^2/Hz}$）。

综上，等效输入噪声电压约为 $\overline{v_i^2}/\Delta f\approx2.0$–$2.3\times10^{-17}\ \mathrm{V^2/Hz}$，约为无负反馈裸晶体管 $4kT(126\ \Omega)=2.09\times10^{-18}\ \mathrm{V^2/Hz}$ 的十倍；而等效输入噪声电流仍保持在基极散粒噪声水平（$\approx1.6\times10^{-24}\ \mathrm{A^2/Hz}$）。
