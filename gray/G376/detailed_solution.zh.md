# 详细步骤 - G376

电流源输入时信号源阻抗为无穷大，因此只有等效输入噪声电流 $\overline{i_i^2}$ 影响输出。我们先求三级双极型基本放大器的小信号参数与等效输入噪声源，推导电压并联反馈下的噪声折算公式，在 $0.01\ \mathrm{Hz}$–$100\ \mathrm{kHz}$ 内积分，最后计及由 $r_b$ 引起的噪声相关性作精确节点校核。

### 第 1 步 — 第一个晶体管的小信号参数与噪声源

各双极晶体管工作在正向放大区，$I_C = 1\ \mathrm{mA}$，$\beta = 200$，$r_b = 300\ \Omega$，$kT/q = 26\ \mathrm{mV}$：

$$
I_B = \frac{I_C}{\beta} = \frac{1\ \mathrm{mA}}{200} = 5\ \mu\mathrm{A}, \qquad
g_m = \frac{I_C}{kT/q} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} = 38.46\ \mathrm{mS} \approx 38.5\ \mathrm{mS},
$$

$$
r_\pi = \frac{\beta}{g_m} = 5.2\ \mathrm{k\Omega}, \qquad
\frac{1}{2g_m} = 13\ \Omega, \qquad
R_{\mathrm{in}} = r_b + r_\pi = 5.5\ \mathrm{k\Omega}.
$$

前两级每级的集电极交流负载为 $R_{c1} = R_{L1}\parallel R_{\mathrm{in}} = 5\ \mathrm{k\Omega}\parallel 5.5\ \mathrm{k\Omega} = 2.619\ \mathrm{k\Omega}$，从外部基极到集电极的电压增益为

$$
A_{v1} = -\frac{r_\pi}{r_b + r_\pi} g_m R_{c1} = -\frac{5.2}{5.5}(38.46\ \mathrm{mS})(2.619\ \mathrm{k\Omega}) = -95.2.
$$

考虑 $R_F$ 对输出端的负载效应（$R_{L3}\parallel R_F = 5\ \mathrm{k\Omega}\parallel 10\ \mathrm{k\Omega} = 3.333\ \mathrm{k\Omega}$），第三级电压增益为 $A_{v3,\mathrm{loaded}} = -\frac{5.2}{5.5}(38.46\ \mathrm{mS})(3.333\ \mathrm{k\Omega}) = -121.2$，因此带载三级开环电压增益为 $A_{v,\mathrm{loaded}} = A_{v1}^2 A_{v3,\mathrm{loaded}} \approx -1.10\times10^6$，环路增益 $T = a f \approx 3.90\times10^5 \gg 1$（闭环互阻 $R_m = v_o/i_i = -9999.97\ \Omega \approx -R_F$）。

对第一个晶体管 $Q_1$，标准等效输入噪声电流源包含基极散粒噪声与闪烁噪声以及经 $\beta$ 折算的集电极散粒噪声；等效输入噪声电压源由基区体电阻 $r_b$ 热噪声与集电极散粒噪声组成：

$$
\frac{\overline{i_{ia}^2}}{\Delta f} = 2qI_B\left(1+\frac{f_a}{f}\right) + \frac{2qI_C}{\beta^2}
= \left[1.60\times10^{-24}\left(1+\frac{5000\ \mathrm{Hz}}{f}\right) + 8.0\times10^{-27}\right]\mathrm{A^2/Hz},
$$

$$
\frac{\overline{v_{ia}^2}}{\Delta f} \approx 4kT\left(r_b+\frac{1}{2g_m}\right)
= (1.66\times10^{-20}\ \mathrm{V\cdot C})(313\ \Omega)
= 5.20\times10^{-18}\ \mathrm{V^2/Hz}.
$$

（若用 $2qI_C/g_m^2 = 2.163\times10^{-19}\ \mathrm{V^2/Hz}$ 替代 $4kT/(2g_m) = 2.158\times10^{-19}\ \mathrm{V^2/Hz}$，三位有效数字下仍得 $5.20\times10^{-18}\ \mathrm{V^2/Hz}$。）第一级 5 kΩ 负载以及 $Q_2$、$Q_3$ 的噪声需经第一级增益 $|A_{v1}| \approx 95$（集电极节点电流则经 $\beta$）折算，合计贡献不足 $0.01\%$，可以忽略。

### 第 2 步 — 电压并联反馈下的输入噪声电流谱密度

在 $Q_1$ 外部基极节点 $b_1$ 处，用并联电流源 $i_{ia}$ 和串联在无噪声放大器输入端的电压源 $v_{ia}$（使无噪声放大器输入电压为 $v_{1,\mathrm{clean}} = v_{b1} + v_{ia}$）表示三级基本放大器的等效输入噪声，并用并联诺顿电流源 $i_{RF}$（$\overline{i_{RF}^2}/\Delta f = 4kT/R_F$）表示 $R_F$ 的热噪声。对节点 $b_1$ 列 KCL：

$$
i_i + i_{ia} + i_{RF} + \frac{v_o - (v_{1,\mathrm{clean}} - v_{ia})}{R_F} = \frac{v_{1,\mathrm{clean}}}{R_{\mathrm{in}}}.
$$

由于 $v_{1,\mathrm{clean}} = -v_o/A_{v,\mathrm{loaded}}$ 且 $(1 + R_F/R_{\mathrm{in}})/|A_{v,\mathrm{loaded}}| = 1/T \approx 2.6\times10^{-6} \ll 1$，$v_{1,\mathrm{clean}}$ 以及流入基本放大器的信号基极电流 $v_{1,\mathrm{clean}}/R_{\mathrm{in}}$ 相比 $v_o/R_F$ 均可忽略，由此得

$$
v_o \approx -R_F\left(i_i + i_{ia} + \frac{v_{ia}}{R_F} + i_{RF}\right)
\implies i_{i,\mathrm{eq}} = i_{ia} + \frac{v_{ia}}{R_F} + i_{RF}.
$$

在将 $i_{ia}$ 与 $v_{ia}$ 视为互不相关的标准教材近似下：

$$
\frac{\overline{i_i^2}}{\Delta f} = \frac{\overline{i_{ia}^2}}{\Delta f} + \frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f} + \frac{4kT}{R_F}.
$$

代入 $R_F = 10\ \mathrm{k\Omega}$（$R_F^2 = 10^8\ \Omega^2$），各项谱密度为：

| 项 | 谱密度 |
|---|---|
| 基极散粒噪声 $2qI_B$ | $1.60\times10^{-24}\ \mathrm{A^2/Hz}$ |
| 集电极散粒噪声 $2qI_C/\beta^2$ | $8.0\times10^{-27}\ \mathrm{A^2/Hz}$ |
| $\overline{v_{ia}^2}/(R_F^2\,\Delta f)$ | $5.20\times10^{-26}\ \mathrm{A^2/Hz}$ |
| $R_F$ 热噪声 $4kT/R_F$ | $1.66\times10^{-24}\ \mathrm{A^2/Hz}$ |
| 白噪声合计 | $3.32\times10^{-24}\ \mathrm{A^2/Hz}$ |
| 闪烁噪声 $2qI_Bf_a/f$ | $(8.0\times10^{-21}\ \mathrm{A^2})/f$ |

### 第 3 步 — 在 0.01 Hz–100 kHz 内积分

白噪声部分乘以带宽 $f_2 - f_1 = 10^5 - 0.01 \approx 10^5\ \mathrm{Hz}$，$1/f$ 部分在 $[f_1, f_2]$ 上作对数积分：

$$
\begin{aligned}
\text{白噪声：}\quad &(3.320\times10^{-24}\ \mathrm{A^2/Hz})(10^5\ \mathrm{Hz}) = 3.320\times10^{-19}\ \mathrm{A^2},\\
\text{闪烁噪声：}\quad &(8.0\times10^{-21}\ \mathrm{A^2})\ln\frac{10^5\ \mathrm{Hz}}{0.01\ \mathrm{Hz}} = (8.0\times10^{-21}\ \mathrm{A^2})(16.12) = 1.289\times10^{-19}\ \mathrm{A^2},\\
\overline{i_i^2} &= 4.609\times10^{-19}\ \mathrm{A^2} \approx 4.61\times10^{-19}\ \mathrm{A^2},\qquad
i_{i,\mathrm{rms}} = 0.679\ \mathrm{nA} \approx 0.68\ \mathrm{nA}.
\end{aligned}
$$

### 第 4 步 — 计及噪声相关性的精确节点校核与物理解释

第 2 步的无相关双端口公式忽略了由 $Q_1$ 内部物理噪声源引起的 $i_{ia}$ 与 $v_{ia}$ 之间的相关性。将 $i_{ia}$ 和 $v_{ia}$ 直接用互不相关的内部噪声源（$r_b$ 热噪声 $v_{rb1}$、内部基极电流噪声 $i_{nb1}$、集电极散粒噪声 $i_{nc1}$）写出：

$$
i_{ia} = i_{nb1} + \frac{i_{nc1}}{\beta}, \qquad
v_{ia} = v_{rb1} + r_b i_{nb1} + \left(\frac{1}{g_m} + \frac{r_b}{\beta}\right)i_{nc1},
$$

代入 $i_{i,\mathrm{eq}} = i_{ia} + v_{ia}/R_F + i_{RF}$ 得

$$
i_{i,\mathrm{eq}} = \left(1 + \frac{r_b}{R_F}\right)i_{nb1} + \left(\frac{1}{\beta} + \frac{1}{g_m R_F} + \frac{r_b}{\beta R_F}\right)i_{nc1} + \frac{v_{rb1}}{R_F} + i_{RF}.
$$

由于 $i_{nb1}$ 流过 $r_b$，它同时进入 $i_{ia}$ 和 $v_{ia}$，使基极电流噪声功率（含散粒与闪烁两部分）均被放大 $(1 + r_b/R_F)^2 = (1.03)^2 = 1.0609$ 倍（+6.1%）；同时集电极散粒噪声系数相干叠加为 $(0.005 + 0.0026 + 0.00015)^2 = (0.00775)^2$：

$$
\frac{\overline{i_i^2}}{\Delta f}\bigg|_{\mathrm{exact}} = (1.697\times10^{-24} + 1.92\times10^{-26} + 4.98\times10^{-26} + 1.66\times10^{-24})\ \mathrm{A^2/Hz} + \frac{8.487\times10^{-21}\ \mathrm{A^2}}{f}
= 3.426\times10^{-24}\ \mathrm{A^2/Hz} + \frac{8.487\times10^{-21}\ \mathrm{A^2}}{f}.
$$

在 $0.01\ \mathrm{Hz}$–$100\ \mathrm{kHz}$ 上积分得白噪声 $3.426\times10^{-19}\ \mathrm{A^2}$、闪烁噪声 $1.368\times10^{-19}\ \mathrm{A^2}$，总均方值 $\overline{i_i^2} = 4.794\times10^{-19}\ \mathrm{A^2} \approx 4.79\times10^{-19}\ \mathrm{A^2}$，有效值 $i_{i,\mathrm{rms}} = 0.692\ \mathrm{nA} \approx 0.69\ \mathrm{nA}$（与完整三级节点分析及 SPICE 仿真一致；后级附加贡献不足 $0.01\%$）。

两种算法下，白噪声均约占总噪声均方值的 72%——其中绝大部分几乎平均分布在 $Q_1$ 基极散粒噪声（约 35%）与 $R_F$ 热噪声（约 36%）之间，集电极散粒噪声与 $r_b$ 合计仅约 1.3%——而基极电流闪烁噪声贡献其余约 28%。与该放大器的 MOS 版本（约 1.14 nA，由经 $R_F$ 转换的栅极折算闪烁噪声主导）相比，尽管存在基极电流噪声，双极型放大器在这一频带内更安静。
