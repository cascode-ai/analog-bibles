# 详细步骤 - G375

放大器由电流源驱动，因此只有等效输入噪声电流起作用。对于电压并联反馈，输入噪声电流等于基本放大器的电流噪声源，加上其电压噪声源除以 $R_F$，再加上 $R_F$ 的热噪声电流。先求 MOS 基本放大器的电压噪声源（热噪声和闪烁噪声部分），得到输入噪声电流谱密度，再在 0.01 Hz–100 kHz 内积分。

### 第 1 步 — 器件跨导与单级增益

饱和区有 $g_m=\sqrt{2k'(W/L)I_D}$：

$$
g_m=\sqrt{2(194\ \mu\mathrm A/\mathrm V^2)(100)(100\ \mu\mathrm A)}=1.970\ \mathrm{mS}\approx 1.97\ \mathrm{mS},
$$

因此每个共源级的电压增益为 $A_1 = g_m(5\ \mathrm{k\Omega})=9.85$，三级无载总电压增益为 $A = A_1^3 \approx 955$。

### 第 2 步 — 电压并联反馈的等效输入噪声电流

电流源输入时信号源阻抗为无穷大，只有等效输入噪声电流 $\overline{i_i^2}$ 影响输出。将无载三级基本放大器用串联在 $M_1$ 栅极的等效输入噪声电压 $v_{ia}$ 与并联在栅极的噪声电流 $i_{ia}$ 表示，并用并联电流源 $i_{RF}$（$\overline{i_{RF}^2}/\Delta f = 4kT/R_F$）表示 $R_F$ 的热噪声。由于 MOS 栅极不取电流且忽略器件电容，$i_{ia} = 0$。

当 $i_i = 0$（输入开路）时，$M_1$ 栅极处的 KCL 要求 $R_F$ 支路净电流为零，因此 $v_o = v_1 - R_F i_{RF}$；同时三级放大器满足 $v_o = -A(v_1 + v_{ia})$。消去 $v_1$ 得 $v_o = -\frac{A}{1+A}(v_{ia} + R_F i_{RF})$。将其与闭环互阻增益 $R_m = v_o/i_i = -\frac{A R_F - R_L}{1+A}$ 相比（前馈项 $R_L/(A R_F) = 5\ \mathrm{k\Omega}/(955\times10\ \mathrm{k\Omega}) \approx 5.2\times10^{-4} \ll 1$ 可忽略），即得输入端并联反馈的标准公式：

$$
\frac{\overline{i_i^2}}{\Delta f}=\frac{\overline{i_{ia}^2}}{\Delta f}+\frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f}+\frac{4kT}{R_F}=\frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f}+\frac{4kT}{R_F}.
$$

### 第 3 步 — 基本放大器的电压噪声源

热噪声部分，折算到 $M_1$ 栅极：包含 $M_1$ 的沟道噪声、第一级的 5 kΩ 负载，以及经第一级增益 $A_1 = 9.85$ 折算的 $M_2$ 沟道噪声与第二级 5 kΩ 负载：

$$
\frac{\overline{v_{ia,th}^2}}{\Delta f}=4kT\left[\frac{2}{3g_m}+\frac{1}{g_m^2(5\ \mathrm{k\Omega})}+\frac{2}{3g_m A_1^2}+\frac{1}{g_m^2(5\ \mathrm{k\Omega})A_1^2}+\dots\right]=4kT(338.4+51.5+3.5+0.5)\ \Omega\approx 4kT(394\ \Omega).
$$

（第三级仅贡献 $0.04\ \Omega$，可以忽略。）

闪烁噪声部分，由题给的折算到栅极的模型：

$$
\frac{\overline{v_{ia,f}^2}}{\Delta f}=\frac{K_f}{WLC_{ox}f}=\frac{3\times10^{-24}\ \mathrm{F\cdot V^2}}{(100\ \mu\mathrm m^2)(4.31\ \mathrm{fF/\mu m^2})f}=\frac{6.96\times10^{-12}\ \mathrm{V^2}}{f},
$$

以上来自 $M_1$，再加上经 $A_1^2$ 折算的 $M_2$ 贡献（约 $1/A_1^2 \approx 1.03\%$，以及 $M_3$ 的 $0.01\%$），得到 $\overline{v_{ia,f}^2}/\Delta f = 7.03\times10^{-12}\ \mathrm{V^2}/f$。

### 第 4 步 — 输入噪声电流谱密度

将 $\overline{v_{ia}^2}/\Delta f$ 除以 $R_F^2=(10\ \mathrm{k\Omega})^2 = 10^8\ \Omega^2$，并加上 $4kT/R_F=1.66\times10^{-24}\ \mathrm{A^2/Hz}$：

$$
\frac{\overline{i_i^2}}{\Delta f}=1.66\times10^{-24}+6.54\times10^{-26}+\frac{7.03\times10^{-20}\ \mathrm{A^2}}{f}
=1.725\times10^{-24}\ \mathrm{A^2/Hz}+\frac{7.03\times10^{-20}\ \mathrm{A^2}}{f}.
$$

### 第 5 步 — 在 0.01 Hz–100 kHz 内积分

白噪声部分积分为谱密度乘以带宽（$10^5 - 0.01 \approx 10^5\ \mathrm{Hz}$），$1/f$ 部分积分为对数：

$$
\begin{aligned}
\text{白噪声：}\quad &(1.725\times10^{-24}\ \mathrm{A^2/Hz})(10^5\ \mathrm{Hz})=1.725\times10^{-19}\ \mathrm{A^2},\\
\text{闪烁噪声：}\quad &(7.033\times10^{-20}\ \mathrm{A^2})\ln\frac{10^5\ \mathrm{Hz}}{0.01\ \mathrm{Hz}}=(7.033\times10^{-20})(16.12)=1.134\times10^{-18}\ \mathrm{A^2},\\
\overline{i_i^2}&=1.306\times10^{-18}\ \mathrm{A^2}\approx 1.31\times10^{-18}\ \mathrm{A^2},\qquad i_{i,\mathrm{rms}}=1.14\ \mathrm{nA}.
\end{aligned}
$$

总量中约 87% 来自经 $R_F$ 转换为电流的闪烁噪声（86% 来自 $M_1$ 本身，0.9% 来自 $M_2$），约 13% 来自 10 kΩ 反馈电阻，基本放大器热噪声仅占 0.5%。若把反馈电阻（或所有电阻）视为无噪声，总量为 $1.07\ \mathrm{nA}$ 有效值。
