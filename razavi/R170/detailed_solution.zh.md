# 详细解答 - R170

### 1. 求偏置点参数和跨导失配

令 $X$、$Y$ 分别为左右漏极，$P$ 为公共源极，$v_o=v_X-v_Y$。本题两个负载均为 $R_D$（$\Delta R=0$）。按教材第 4 章常规小信号近似，对 $M_1$、$M_2$ 取 $\lambda=0$、$\gamma=0$，仅对尾电流源保留 $\lambda=0.1\ \mathrm{V^{-1}}$ 以计算输出电阻 $R_{SS}$。

由表 2.1（$U_O=350\ \mathrm{cm^2/V/s}$，$t_{ox}=9\times 10^{-9}\ \mathrm{m}$，$\varepsilon_{ox}=3.9\varepsilon_0\approx 3.45\times 10^{-11}\ \mathrm{F/m}$），得

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}\approx 3.84\ \mathrm{fF/\mu m^2},\qquad
\mu_nC_{ox}=(350\ \mathrm{cm^2/V/s})(3.84\ \mathrm{fF/\mu m^2})\approx 134\ \mu\mathrm{A/V^2}.
$$

尾管承载 $I_{SS}=1\ \mathrm{mA}$，其小信号输出电导约为 $\lambda I_{SS}$。输入管的饱和区平方律 $I_D=\beta(V_{GS}-V_{TH})^2/2$ 给出 $g_m=\beta(V_{GS}-V_{TH})$。按标称支路电流 $I_D=I_{SS}/2$ 计算 $V_{ov}$ 和 $g_m$：

$$
\begin{aligned}
R_{SS}&\approx\frac{1}{\lambda I_{SS}}
       =\frac{1}{(0.1\ \mathrm{V^{-1}})(1\ \mathrm{mA})}
       =10\ \mathrm{k}\Omega,\\
\beta&=\mu_nC_{ox}(W/L)=(134\ \mu\mathrm{A/V^2})(50/0.5)
       =13.4\ \mathrm{mA/V^2},\\
V_{ov}&=\sqrt{I_{SS}/\beta}\approx0.2732\ \mathrm V,\qquad
g_m=\beta V_{ov}\approx3.6606\ \mathrm{mS}.
\end{aligned}
$$

取 $V_{DD}=3\ \mathrm{V}$ 与 $V_{in,CM}=1.5\ \mathrm{V}$ 校验饱和区：直流漏极电位 $V_X=V_Y=V_{DD}-(I_{SS}/2)R_D=2.0\ \mathrm{V}$，明显高于 $V_{in,CM}-V_{THN}=0.8\ \mathrm{V}$；共源极电位 $V_P=V_{in,CM}-V_{THN}-V_{ov}\approx 0.53\ \mathrm{V}$（计及体效应时约 $0.43\ \mathrm{V}$），高于尾管过驱动电压 $V_{ov,SS}=\sqrt{2I_{SS}/\beta}\approx 0.39\ \mathrm{V}$。三只 NMOS 管均处于饱和区。

差模输入为零时，两栅极的直流电压相同，两源极都接 $P$。取 $V_{TH2}-V_{TH1}=\Delta V_{TH}=1\ \mathrm{mV}$ 以确定输出极性。于是 $V_{ov1}-V_{ov2}=\Delta V_{TH}$，得到

$$
\Delta g_m=g_{m1}-g_{m2}=\beta\Delta V_{TH}
=(13.4\ \mathrm{mA/V^2})(1\ \mathrm{mV})=13.4\ \mu\mathrm S.
$$

相对失配 $\Delta g_m/g_m=\Delta V_{TH}/V_{ov}$ 约为 0.37%。用标称 $g_m$ 近似平均跨导时，误差更小。由电流之和 $I_{SS}=(g_{m1}^2+g_{m2}^2)/(2\beta)$ 得到 $(g_{m1}+g_{m2})/2=\sqrt{\beta I_{SS}-(\Delta g_m/2)^2}$，其与 $g_m$ 的差只在 $\Delta g_m$ 的二阶项出现。

### 2. 求公共源极电压和两种小信号增益

对小信号栅压，令 $v_{dm}=v_{in1}-v_{in2}$，$v_{cm}=(v_{in1}+v_{in2})/2$。按所采纳的第 4 章建模假设（忽略 $M_1$、$M_2$ 的沟道长度调制和体效应），两支路电流为

$$
i_1=g_{m1}(v_{cm}+v_{dm}/2-v_P),\qquad
i_2=g_{m2}(v_{cm}-v_{dm}/2-v_P).
$$

$$
\begin{aligned}
v_P &= R_{SS}(i_1+i_2),\\
v_P &= \frac{R_{SS}\bigl[(g_{m1}+g_{m2})v_{cm}+\Delta g_m v_{dm}/2\bigr]}{D},
\qquad D=1+(g_{m1}+g_{m2})R_{SS}.
\end{aligned}
$$

施加共模激励时，两管的栅源电压变化均为 $v_{cm}-v_P=v_{cm}/D$。

<!-- diagram: diagram-01.cir -->

两负载相等，故 $v_o=-R_D(i_1-i_2)$。当 $v_{dm}=0$ 时，两管电流之差为 $\Delta g_m v_{cm}/D$，得到

$$
A_{CM-DM}=-\frac{R_D\Delta g_m}{D}
\approx-\frac{(2\ \mathrm{k}\Omega)(13.4\ \mu\mathrm S)}{74.21}
\approx-3.61\times10^{-4}.
$$

当 $v_{cm}=0$ 时，$i_1-i_2=(g_{m1}+g_{m2})v_{dm}/2-\Delta g_m v_P$。代入公共源极电压，得到

$$
A_{DM}=-R_D\left(\frac{g_{m1}+g_{m2}}{2}
          -\frac{R_{SS}(\Delta g_m)^2}{2D}\right)
\approx -g_mR_D\approx -7.32.
$$

公共源极变化对差模增益的修正与跨导失配的平方成正比，共模转换增益与跨导失配成正比。

### 3. 求输出信噪比

图 4.32 中的信号源使左栅极相对右栅极变化，因此除差模输入 $v_{dm}$ 外，还产生共模输入 $v_{cm}=v_{dm}/2$。这部分共模信号在输出中的峰峰值约为 $1.81\ \mu\mathrm V$。噪声等量加在两栅极，由 $A_{CM-DM}$ 转换到差分输出。

$$
\begin{aligned}
V_{o,\mathrm{signal,pp}}&=|A_{DM}+A_{CM-DM}/2|(10\ \mathrm{mV})\approx73.2\ \mathrm{mV},\\
V_{o,\mathrm{noise,pp}}&=|A_{CM-DM}|(100\ \mathrm{mV})\approx36.1\ \mu\mathrm V,\\
\mathrm{SNR}&=\frac{V_{o,\mathrm{signal,pp}}}{V_{o,\mathrm{noise,pp}}}
              \approx2.03\times10^3.
\end{aligned}
$$

幅度比换算为分贝得 $20\log_{10}(\mathrm{SNR})\approx66.1\ \mathrm{dB}$。阈值失配反向时，噪声增益变号。单侧接法的信号在输出端只变化几微伏，所以信噪比在所示精度下相同。

按所取的失配极性，直流输出失调幅值为 $R_D(I_{D1}-I_{D2})=R_D\Delta g_m(g_{m1}+g_{m2})/(2\beta)\approx7.32\ \mathrm{mV}$。测量峰峰值时，恒定失调会相消。

模型敏感性说明：若对 $M_1$、$M_2$ 额外计入表 2.1 体效应（$\gamma=0.45\ \mathrm{V^{1/2}}$），共源极退化分母 $1+2(g_m+g_{mb})R_{SS}$ 增大约 $19\%$（$\eta\approx 0.195$），$\mathrm{SNR}$ 升至约 $2.42\times 10^3$（$67.7\ \mathrm{dB}$）；若进一步对 $M_1$、$M_2$ 计入 $\lambda=0.1\ \mathrm{V^{-1}}$，$\Delta g_m$ 与 $\Delta g_{ds}$ 项会部分抵消，使 $\mathrm{SNR}$ 进一步提高。以上主解沿用教材第 4 章对 $M_1$、$M_2$ 的常规近似。
