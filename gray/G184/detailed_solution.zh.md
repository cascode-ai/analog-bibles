# 详细步骤 - G184

由偏置电流和几何尺寸求出 $g_m$ 与 $C_{gs}$，把跨接电容 $C_{gd}$ 等效为栅极和漏极两侧的密勒电容，并验证 $R_S$ 与栅极总电容构成的输入极点主导 −3-dB 频率。由于 $\lambda = 0$（$r_o \to \infty$）且 $C_{db} = 0$，输出节点只有 $R_L$ 和 $C_{gd}$ 的漏极侧。

### 第 1 步 — 跨导与低频增益

有效沟道长度为 $L_{\text{eff}} = L_{\text{drwn}} - 2L_d - X_d = 2\ \mu\mathrm{m} - 2(0.2\ \mu\mathrm{m}) - 0 = 1.6\ \mu$m，故 $W/L_{\text{eff}} = 100/1.6 = 62.5$。在饱和区，记过驱动电压 $V_{ov} = V_{GS} - V_t$，由平方律模型 $I_D = \tfrac{k_n'}{2}\tfrac{W}{L_{\text{eff}}}V_{ov}^2$ 得小信号跨导

$$
g_m = \sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} = \sqrt{3.75}\ \mathrm{mA/V} \approx 1.936\ \mathrm{mA/V}\ (\approx 1.94\ \mathrm{mA/V}).
$$

低频时各电容相当于开路，MOS 管栅极无电流流入（$r_\pi \to \infty$），故 $v_{gs} = v_i$；结合 $\lambda = 0$，低频小信号电压增益为

$$
A_{v0} = \left.\frac{v_o}{v_i}\right|_{\omega=0} = -g_mR_L = -(1.936\ \mathrm{mA/V})(5\ \mathrm{k\Omega}) \approx -9.682\ (\approx -9.68).
$$

### 第 2 步 — 栅源电容

由题给饱和区公式可得

$$
C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) \approx 74.67\ \mathrm{fF}\ (\approx 74.7\ \mathrm{fF}).
$$

### 第 3 步 — 密勒电容与输入极点

$C_{gd}$ 跨接在栅极与漏极之间，低频时两端电压增益为 $v_o/v_{gs} = -g_mR_L \approx -9.682$。密勒近似将其等效为栅极对地电容

$$
C_M = C_{gd}(1 + g_mR_L) = (14\ \mathrm{fF})(1 + 9.682) \approx 149.55\ \mathrm{fF}\ (\approx 150\ \mathrm{fF}),
$$

于是栅极节点的总输入电容为

$$
C_t = C_{gs} + C_M \approx 74.67\ \mathrm{fF} + 149.55\ \mathrm{fF} = 224.22\ \mathrm{fF}\ (\approx 224\ \mathrm{fF}).
$$

栅极处看到的唯一电阻是 $R_S$（MOS 管没有 $r_\pi$，题目也未给出栅极电阻），因此输入极点给出

$$
\omega_{-3\text{dB}} = \frac{1}{R_SC_t} = \frac{1}{(10\ \mathrm{k\Omega})(224.22\ \mathrm{fF})} \approx 4.460\times10^8\ \mathrm{rad/s},\qquad
f_{-3\text{dB}} = \frac{\omega_{-3\text{dB}}}{2\pi} \approx 70.98\ \mathrm{MHz}\ (\approx 71.0\ \mathrm{MHz}).
$$

在漏极节点，输出侧密勒电容为 $C_{M,\text{out}} = C_{gd}\bigl[1 + 1/(g_mR_L)\bigr] \approx 15.45$ fF，与 $R_L = 5\ \mathrm{k\Omega}$ 共同形成位于 $f_{p,\text{out}} = 1/(2\pi R_LC_{M,\text{out}}) \approx 2.06$ GHz（约为 $29\,f_{-3\text{dB}}$）的输出极点。由于该极点远高于 $71.0$ MHz，输入极点主导整个放大器的 −3-dB 频率。

### 第 4 步 — 与精确传递函数的比较

不采用密勒近似，直接对栅极和漏极列写 KCL 方程，可得精确的双极点单零点传递函数

$$
\frac{v_o(s)}{v_i(s)} = \frac{-g_mR_L(1 - sC_{gd}/g_m)}{1 + s\bigl[R_SC_{gs} + R_SC_{gd}(1 + g_mR_L) + R_LC_{gd}\bigr] + s^2R_SR_LC_{gs}C_{gd}}.
$$

密勒近似略去了 $s$ 一次项系数中的 $R_LC_{gd}$ 项（等价于忽略经 $C_{gd}$ 流入 $R_L$ 的电流）。保留该项即得开路时间常数（主极点）估计

$$
\omega_{p1,\text{OCT}} = \frac{1}{R_S\bigl[C_{gs} + C_{gd}(1 + g_mR_L + R_L/R_S)\bigr]} \approx 4.325\times10^8\ \mathrm{rad/s}\quad (68.8\ \mathrm{MHz}).
$$

精确传递函数的两个极点分别位于 $f_{p1} \approx 69.52$ MHz 和 $f_{p2} \approx 6.97$ GHz，右半平面零点位于 $f_z = g_m/(2\pi C_{gd}) \approx 22.0$ GHz，其精确 −3-dB 频率为 $69.51$ MHz（$\approx 69.5$ MHz）。可见密勒近似结果 $71.0$ MHz 比精确 −3-dB 频率高约 $2.1\%$，比开路时间常数估计高约 $3.1\%$。
