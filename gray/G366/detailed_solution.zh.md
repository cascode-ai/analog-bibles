# 详细步骤 - G366

先求直流偏置点并验证晶体管处于正向放大区，再构建 $Q_1$ 基极处的等效输入噪声电压（综合差分对两半电路、发射极电阻以及折算到输入端的集电极负载噪声）和等效输入噪声电流，最后计算 $R_S=50\ \Omega$ 时的噪声系数。在如此低的源电阻下，电压噪声源占主导。

### 第 1 步 — 直流偏置点与小信号参数

由题意 $R_S$ 不影响直流偏置，且 $I_B r_b \approx 0.09\ \mathrm{mV}$ 可忽略，因此两管基极直流电位均为 $0\ \mathrm{V}$，发射极电位均为 $V_E = -V_{BE(\text{on})} = -0.7\ \mathrm{V}$。尾电流 $I_{EE} = 2I_E$ 经两个并联的 $500\ \Omega$ 发射极电阻（$R_E/2 = 250\ \Omega$）再串联 $R_{EE} = 100\ \mathrm{k\Omega}$ 流入 $-10\ \mathrm{V}$ 电源：

$$
I_{EE}=\frac{10\ \mathrm{V}-0.7\ \mathrm{V}}{100\ \mathrm{k\Omega}+250\ \Omega}=92.8\ \mu\mathrm{A},\qquad
I_E=\frac{I_{EE}}{2}=46.4\ \mu\mathrm{A}.
$$

取 $\beta = 100$（$\alpha = \beta/(\beta+1) = 100/101$），每只晶体管的集电极与基极直流电流为

$$
I_C=\alpha I_E=\frac{100}{101}(46.38\ \mu\mathrm{A})=45.9\ \mu\mathrm{A},\qquad
I_B=\frac{I_C}{\beta}=0.459\ \mu\mathrm{A}.
$$

检验工作区：$V_C = 10\ \mathrm{V} - I_C R_C = 10 - (45.9\ \mu\mathrm{A})(20\ \mathrm{k\Omega}) = 9.08\ \mathrm{V} > V_B = 0\ \mathrm{V}$，且 $V_{CE} = 9.08 - (-0.7) = 9.78\ \mathrm{V}$，故 $Q_1$ 与 $Q_2$ 均稳固工作在正向放大区。用未舍入的 $I_C = 45.92\ \mu\mathrm{A}$ 及 $V_T = kT/q = 26\ \mathrm{mV}$ 求小信号参数：

$$
g_m=\frac{I_C}{V_T}=\frac{45.92\ \mu\mathrm{A}}{26\ \mathrm{mV}}=1.77\ \mathrm{mS},\qquad
\frac{1}{g_m}=566\ \Omega,\qquad
\frac{1}{2g_m}=283\ \Omega,\qquad
r_\pi=\frac{\beta}{g_m}=56.6\ \mathrm{k\Omega}.
$$

（若近似取 $\alpha \approx 1$，得 $I_C = 46.4\ \mu\mathrm{A}$、$g_m = 1.78\ \mathrm{mS}$、$1/(2g_m) = 280\ \Omega$，最终噪声系数在 0.1 dB 精度下不变。）

### 第 2 步 — 等效输入噪声电压

求 $Q_1$ 基极处的 $\overline{v_i^2}/\Delta f$ 时，将输入端交流短路到地。由于电路对称且输出 $v_o = v_{c1} - v_{c2}$ 为纯差分输出，单端输入信号在 $Q_1$ 基极产生的共模分量会在 $v_o$ 中抵消，公共尾节点构成差模交流地。每一半电路即为带发射极负反馈的共射级，在大 $\beta$ 近似下，其等效输入电压噪声功率谱密度（来自基极电阻 $r_b$ 的热噪声、集电极散粒噪声 $2qI_C = 2kTg_m$ 经 $g_m^2$ 折算到基极的 $4kT/(2g_m)$ 以及 $R_E$ 的热噪声）为

$$
\frac{\overline{v_{i,\text{half}}^2}}{\Delta f}\approx 4kT\left(r_b+\frac{1}{2g_m}+R_E\right)=4kT(200+283.1+500)\ \Omega=4kT(983.1\ \Omega),
$$

其中每半边的基极散粒噪声电压项 $2qI_B(r_b+R_E)^2 = 4kT(4.3\ \Omega)$ 仅占总噪声的约 $0.4\%$，予以略去。差分输出响应两基极电压之差，因此 $Q_1$ 与 $Q_2$ 互不相关的等效输入电压噪声按均方值相加，合并为 $Q_1$ 基极处的一个等效噪声源：

$$
2\left(r_b+\frac{1}{2g_m}+R_E\right)=2(983.1\ \Omega)=1966\ \Omega.
$$

两个 $20\ \mathrm{k\Omega}$ 集电极负载在 $v_{c1}$、$v_{c2}$ 处产生互不相关的热噪声，总输出噪声谱密度为 $2\cdot 4kTR_C$。通过从 $Q_1$ 基极到 $v_o$ 的差模电压增益折算到输入端（略去 $r_b/\beta = 2\ \Omega$ 及约 $1\%$ 的 $(\beta+1)/\beta$ 因子）：

$$
|A_d|=\frac{2R_C}{2(1/g_m+R_E)}=\frac{R_C}{1/g_m+R_E}=\frac{20\ \mathrm{k\Omega}}{566.1\ \Omega+500\ \Omega}=18.76\approx 18.8,
$$

$$
\frac{2\cdot 4kTR_C}{A_d^2}=4kT\,\frac{40\ \mathrm{k\Omega}}{18.76^2}=4kT(113.7\ \Omega)\approx 4kT(114\ \Omega).
$$

$100\ \mathrm{k\Omega}$ 尾电阻仅向公共尾节点注入共模噪声电流，在两侧对称支路中平分并在差分输出 $v_o = v_{c1} - v_{c2}$ 中相互抵消。将未舍入的等效噪声电阻相加得

$$
\frac{\overline{v_i^2}}{\Delta f}\approx 4kT(1966.1+113.7)\ \Omega=4kT(2.08\ \mathrm{k\Omega})=3.45\times 10^{-17}\ \mathrm{V^2/Hz}.
$$

### 第 3 步 — 等效输入噪声电流

求 $Q_1$ 基极处的 $\overline{i_i^2}/\Delta f$ 时，将 $Q_1$ 基极交流开路而 $Q_2$ 基极仍接地。$Q_1$ 的基极散粒噪声 $2qI_B$ 直接注入 $Q_1$ 内部基极（另有来自 $Q_1$ 集电极散粒噪声的 $2qI_C/\beta^2 = 2qI_B/\beta$，可忽略）；而 $Q_2$ 的基极散粒噪声经 $r_b$ 旁路到地，且其发射极面对高阻值尾电阻 $R_{EE}$，因此 $Q_2$ 对 $\overline{i_i^2}$ 的贡献可忽略。由此得

$$
\frac{\overline{i_i^2}}{\Delta f}\approx 2qI_B=2(1.6\times 10^{-19}\ \mathrm{C})(0.459\ \mu\mathrm{A})=1.47\times 10^{-25}\ \mathrm{A^2/Hz}.
$$

### 第 4 步 — $R_S=50\ \Omega$ 时的噪声系数

忽略 $v_i$ 与 $i_i$ 之间极微弱的相关性，噪声因子（noise factor）为

$$
F=1+\frac{\overline{v_i^2}/\Delta f+(\overline{i_i^2}/\Delta f)R_S^2}{4kTR_S}
=1+\frac{4kT(2080\ \Omega)+(1.47\times 10^{-25}\ \mathrm{A^2/Hz})(50\ \Omega)^2}{4kT(50\ \Omega)}
=1+\frac{2080+0.022}{50}=42.6,
$$

$$
\mathrm{NF}=10\log_{10}(42.6)=16.3\ \mathrm{dB}.
$$

等效输入电流噪声源仅折合 $0.022\ \Omega$ 等效电阻，完全可以忽略（因为 $R_S = 50\ \Omega$ 远小于最佳源电阻 $\sqrt{\overline{v_i^2}/\overline{i_i^2}} \approx 15.3\ \mathrm{k\Omega}$）。不同建模近似对结果影响很小：
- 忽略集电极负载噪声时，$F = 1 + 1966/50 = 40.3$（$\mathrm{NF} = 16.1\ \mathrm{dB}$）。
- 取 $\alpha \approx 1$（$I_C = 46.4\ \mu\mathrm{A}$）时，$R_{\text{eq}} = 2.07\ \mathrm{k\Omega}$，$F = 42.5$（$\mathrm{NF} = 16.3\ \mathrm{dB}$；不计负载时为 $16.0\ \mathrm{dB}$）。
- 保留全部有限 $\beta$ 增益/噪声修正项、$2qI_B(r_b+R_E)^2$ 及 $v_i$–$i_i$ 相关性的精确小信号节点噪声分析给出 $R_{\text{eq}} = 2.11\ \mathrm{k\Omega}$、$F = 43.1$、$\mathrm{NF} = 16.35\ \mathrm{dB}$，与手算结果相差不到 $0.05\ \mathrm{dB}$。

差分对加倍的电压噪声与两个 $500\ \Omega$ 发射极负反馈电阻，使电路的噪声远大于 $50\ \Omega$ 信号源本身。
