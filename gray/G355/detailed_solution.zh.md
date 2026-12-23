# 详细步骤 - G355

先求每个晶体管的直流偏置，推导单个双极晶体管的标准输入等效噪声源，再合并差分对的两个器件：两个互不相关的电压噪声源按均方值相加，合成一个与 $Q_1$ 基极串联的电压发生器，而每个基极保留各自到地的独立电流发生器。

### 第 1 步 — 每个晶体管的偏置

设匹配晶体管 $Q_1$、$Q_2$ 工作在正向放大区（forward-active region）。由电路对称性，尾电流在两发射极间平均分配：$I_{E1} = I_{E2} = I_{EE}/2 = 0.5\ \mu\mathrm{A}$。因 $\beta_1 = \beta_2 = \beta = 5000 \gg 1$，$\alpha = \beta/(\beta+1) \approx 0.9998 \approx 1$，故 $I_C = \alpha I_E \approx I_{EE}/2$。取 $V_T = kT/q = 26\ \mathrm{mV}$ 并使用未舍入中间值计算，每个器件的工作点为

$$
I_C \approx \frac{I_{EE}}{2} = 0.5\ \mu\mathrm{A},\qquad
g_m = \frac{I_C}{V_T} = \frac{0.5\ \mu\mathrm{A}}{26\ \mathrm{mV}} \approx 19.23\ \mu\mathrm{A/V},\qquad
\frac{1}{2g_m} = \frac{V_T}{2I_C} = 26\ \mathrm{k\Omega},\qquad
I_B = \frac{I_C}{\beta} = \frac{0.5\ \mu\mathrm{A}}{5000} = 0.1\ \mathrm{nA}.
$$

### 第 2 步 — 单个晶体管的输入等效噪声源

在中频混合 $\pi$（hybrid-$\pi$）噪声模型中（忽略闪烁噪声和电容效应），单个 BJT 有三个互不相关的内部噪声源：基区电阻热噪声 $\overline{v_b^2}/\Delta f = 4kT r_b$、基极电流散粒噪声（shot noise）$\overline{i_b^2}/\Delta f = 2qI_B$ 和集电极电流散粒噪声 $\overline{i_c^2}/\Delta f = 2qI_C$。

将集电极散粒噪声经 $g_m$ 折算到基极，并代入 $I_C = g_m V_T = g_m(kT/q)$，得

$$
\frac{\overline{i_c^2}/\Delta f}{g_m^2} = \frac{2qI_C}{g_m^2} = \frac{2q(kT/q)}{g_m} = 4kT\cdot\frac{1}{2g_m}.
$$

基极散粒噪声在 $r_b$ 上产生的电压噪声为 $2qI_B r_b^2 = 8.0\times 10^{-24}\ \mathrm{V^2/Hz}$，比 $4kT r_b = 8.3\times 10^{-18}\ \mathrm{V^2/Hz}$ 低六个数量级（且 $r_b/\beta = 0.1\ \Omega \ll 1/g_m = 52\ \mathrm{k\Omega}$），完全可忽略。将集电极散粒噪声经 $\beta$ 折算到基极电流，则叠加 $2qI_C/\beta^2$ 到基极散粒噪声上。因此单个晶体管 $Q_1$（$Q_2$ 相同）的输入等效电压和电流噪声源为

$$
\frac{\overline{v_{i1}^2}}{\Delta f} = 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(0.5 + 26)\ \mathrm{k\Omega} = 4kT(26.5\ \mathrm{k\Omega}) \approx 4.40\times 10^{-16}\ \mathrm{V^2/Hz},
$$

$$
\frac{\overline{i_{i1}^2}}{\Delta f} = 2q\left(I_B + \frac{I_C}{\beta^2}\right).
$$

在如此低的偏置电流下，$1/(2g_m)$ 项（$26\ \mathrm{k\Omega}$）远大于 $r_b$（$0.5\ \mathrm{k\Omega}$）。

### 第 3 步 — 合并两半电路

将两个含噪晶体管分别替换为无噪声器件及其输入等效噪声对：位于 $Q_1$ 处的 $(\overline{v_{i1}^2}, \overline{i_{i1}^2})$ 和位于 $Q_2$ 处的 $(\overline{v_{i2}^2}, \overline{i_{i2}^2})$。尾电流源 $I_{EE}$ 视为理想无噪声电流源（即使存在尾电流噪声，也会平均分配为共模电流，在平衡差分输出中相互抵消）。

差分对响应差模输入电压 $v_{b1} - v_{b2}$（对差模信号而言公共发射极节点为小信号虚地）。因此与 $Q_2$ 基极串联的电压噪声源，等效于与 $Q_1$ 基极串联的一个大小相等、极性相反的噪声源。两个噪声源互不相关，均方值相加，得到与 $Q_1$ 基极串联的单个电压噪声源：

$$
\frac{\overline{v^2}}{\Delta f} = \frac{\overline{v_{i1}^2}}{\Delta f} + \frac{\overline{v_{i2}^2}}{\Delta f} = 2\cdot 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(53\ \mathrm{k\Omega})
= (1.66\times 10^{-20}\ \mathrm{V\cdot C})(53\ \mathrm{k\Omega}) \approx 8.80\times 10^{-16}\ \mathrm{V^2/Hz},
$$

即 $\overline{v^2} \approx 8.8\times 10^{-16}\,\Delta f\ \mathrm{V^2}$，对应的有效值电压噪声谱密度为 $\sqrt{8.80\times 10^{-16}} \approx 29.7\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$（约 $30\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$）。（若直接用题给 $q = 1.6\times 10^{-19}\ \mathrm{C}$ 与 $kT/q = 26\ \mathrm{mV}$ 计算 $2(4kT r_b + 2qI_C/g_m^2)$，因 $4qV_T = 1.664\times 10^{-20}\ \mathrm{V\cdot C}$，得 $8.82\times 10^{-16}\ \mathrm{V^2/Hz}$，两者仅差 $0.24\%$。）

两个输入电流噪声源不能如此合并到同一侧，因为它们各自流过驱动对应基极的外部源阻抗。当 $\beta \gg 1$ 时，每个基极保留各自到地的独立电流发生器：

$$
\frac{\overline{i^2}}{\Delta f} = 2q\left(I_B + \frac{I_C}{\beta^2}\right)
= 2(1.6\times 10^{-19}\ \mathrm{C})(0.1\ \mathrm{nA} + 20\ \mathrm{fA}) \approx 3.20\times 10^{-29}\ \mathrm{A^2/Hz},
$$

即 $\overline{i^2} \approx 3.2\times 10^{-29}\,\Delta f\ \mathrm{A^2}$，对应的有效值电流噪声谱密度为 $\sqrt{3.20\times 10^{-29}} \approx 5.66\ \mathrm{fA}/\sqrt{\mathrm{Hz}}$（约 $5.7\ \mathrm{fA}/\sqrt{\mathrm{Hz}}$）；集电极折算项 $I_C/\beta^2 = 20\ \mathrm{fA}$ 仅占 $I_B$ 的 $0.02\%$，可忽略不计。

### 第 4 步 — 解释

超 $\beta$ 器件的基极电流只有 $0.1\ \mathrm{nA}$，因此输入噪声电流极小，非常适合高阻抗信号源。低偏置电流的代价是较大的输入噪声电压，它主要由每个器件经 $1/(2g_m) = 26\ \mathrm{k\Omega}$ 折算的集电极散粒噪声贡献（占 $\overline{v^2}$ 的 $98.1\%$，而 $r_b$ 仅占 $1.9\%$）。若仅在一侧基极接单端源电阻 $R_S$（另一侧基极交流接地），电压与电流噪声贡献在 $R_S = \sqrt{\overline{v^2}/\overline{i^2}} \approx 5.2\ \mathrm{M\Omega}$ 处相等；若两侧基极对称各串联一个源电阻 $R_S$，两个电流源共同贡献 $2\overline{i^2} R_S^2$，此时两者在每侧 $R_S = \sqrt{\overline{v^2}/(2\overline{i^2})} \approx 3.7\ \mathrm{M\Omega}$ 处相等。
