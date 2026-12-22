# 详细解答 - R168


**模型与参数假设：** 主解采用第四章手算模型，匹配输入管工作在饱和区，忽略输入管的 \(r_{O1,2}\) 与 \(g_{mb1,2}\)，保留尾管输出电阻 \(R_{SS}=1/(\lambda I_{SS})=10\ \mathrm{k\Omega}\)。由表 2.1 的 \(t_{ox}=9\times10^{-9}\ \mathrm m\) 得 \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\)，所以 \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\)，下文手算取 \(134\ \mu\mathrm{A/V^2}\)。取 \(V_{TO}=0.7\ \mathrm V\)、\(\gamma=0.45\ \mathrm{V^{1/2}}\)、\(\phi=0.9\ \mathrm V\)、\(V_{in,CM}=1.5\ \mathrm V\) 时，直流源节点约为 \(V_P=0.434\ \mathrm V\)，高于尾管过驱动电压 \(0.386\ \mathrm V\)；漏极节点约为 \(2.0\ \mathrm V\)，因此饱和区假设自洽。

### 1. 计算偏置点的小信号参数

令 $X$、$Y$ 分别表示左右漏极，$P$ 表示公共源极，$v_o=v_X-v_Y$。小写电压和电流表示相对于直流偏置点的小信号变化。分析假设各 NMOS 在直流偏置点和小信号摆幅内保持饱和。1.5 V 输入共模电平用来设置工作点，漏极和尾管的电压余量取决于电源及偏置电压。

尾管承载 $I_{SS}=1\ \mathrm{mA}$。小信号输出电导为 $g_{ds}\approx\lambda I_{SS}$，因此尾管输出电阻为

$$
R_{SS}\approx\frac{1}{\lambda I_{SS}}
=\frac{1}{(0.1\ \mathrm{V^{-1}})(1\ \mathrm{mA})}
=10\ \mathrm{k}\Omega.
$$

每只匹配输入管的偏置电流为 $I_D=I_{SS}/2$。饱和区平方律为 $I_D=\beta V_{ov}^2/2$，其中 $\beta=\mu_n C_{ox}(W/L)$，$V_{ov}=V_{GS}-V_{TH}$。求导得 $g_m=\beta V_{ov}=\sqrt{2\beta I_D}$。代入 $\beta=(134\ \mu\mathrm{A/V^2})(50/0.5)=13.4\ \mathrm{mA/V^2}$，得到

$$
g_m=\sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})}\approx3.6606\ \mathrm{mS}.
$$

右侧负载比左侧大 $\Delta R_D=0.005R_D=(0.005)(2\ \mathrm{k}\Omega)=10\ \Omega$。

### 2. 差模增益

对纯差模输入 $v_{dm}=v_{in1}-v_{in2}$，两栅极分别变化 $+v_{dm}/2$ 和 $-v_{dm}/2$。两输入管的 $g_m$ 相同，且忽略其输出电导，因而栅极变化对源极总电流的贡献相消，公共源极为交流地。两漏极的电压变化分别为 $v_X=-g_m(v_{dm}/2)R_D$ 和 $v_Y=g_m(v_{dm}/2)(R_D+\Delta R_D)$，所以

$$
A_{DM}=\frac{v_X-v_Y}{v_{dm}}=-g_m(R_D+\Delta R_D/2),\qquad
|A_{DM}|\approx(3.6606\ \mathrm{mS})(2.005\ \mathrm{k}\Omega)\approx7.34.
$$

用 $R_D$ 近似平均负载时，得到 $|A_{DM}|\approx7.32$，变化约为 0.25%。

### 3. 共模到差模的转换

共模变化 $v_{cm}$ 同时加在两栅极。每只输入管的小信号漏电流均为 $i=g_m(v_{cm}-v_P)$。

<!-- diagram: diagram-01.cir -->

在公共源极，尾电阻承载两支路电流，因此 $v_P=2iR_{SS}$。求解 $i$ 得

$$
i=g_m(v_{cm}-2iR_{SS})
\quad\Longrightarrow\quad
i=\frac{g_m}{1+2g_mR_{SS}}v_{cm}.
$$

两漏极的电压变化为 $v_X=-iR_D$ 和 $v_Y=-i(R_D+\Delta R_D)$，两者之差为 $i\Delta R_D$，因此

$$
A_{CM-DM}=\frac{g_m\Delta R_D}{1+2g_mR_{SS}}
\approx\frac{(3.6606\ \mathrm{mS})(10\ \Omega)}{1+2(3.6606\ \mathrm{mS})(10\ \mathrm{k}\Omega)}
\approx4.93\times10^{-4}.
$$

尾电阻使共模电流缩小至原来的约 $1/74.2$。差分端取两负载产生的电压之差。在这个模型中，两负载相等时该电压差为零。

### 4. 求输出幅度及信噪比

图 4.32 中的信号源使左栅极相对右栅极变化，可将其分解为大小为 $v_{dm}$ 的差模输入和大小为 $v_{dm}/2$ 的共模输入。此接法的信号增益为 $A_{DM}+A_{CM-DM}/2$。对 $10\ \mathrm{mV}$ 的峰峰值输入，第二项产生的峰峰值约为 $2.47\ \mu\mathrm V$，保留三位有效数字时，两种算法均给出 $73.4\ \mathrm{mV}$。噪声电压则等量加到两栅极上。

$$
\begin{aligned}
V_{o,\mathrm{signal,pp}}&=|A_{DM}+A_{CM-DM}/2|(10\ \mathrm{mV})
                       \approx73.4\ \mathrm{mV},\\
V_{o,\mathrm{noise,pp}}&=|A_{CM-DM}|(100\ \mathrm{mV})\approx49.3\ \mu\mathrm V,\\
\mathrm{SNR}&=\frac{V_{o,\mathrm{signal,pp}}}{V_{o,\mathrm{noise,pp}}}
             \approx1.49\times10^3.
\end{aligned}
$$

幅度比换算为分贝得 $20\log_{10}(\mathrm{SNR})\approx63.45\ \mathrm{dB}$。作为核对，仅计入信号的差模分量时，$\mathrm{SNR}\approx(|A_{DM}|/|A_{CM-DM}|)(10/100)$，在所示精度下结果相同。

作为对照，若自洽地计入表 2.1 的输入管参数 \(r_{O1,2}=20\ \mathrm{k\Omega}\) 和 \(g_{mb}\simeq0.713\ \mathrm{mS}\)，得到 \(|A_{DM}|\simeq6.67\)、\(|A_{CM-DM}|\simeq3.71\times10^{-4}\)、\(\mathrm{SNR}\simeq1.80\times10^3\)（65.1 dB）。该结果与手算模型结果同等接受。
