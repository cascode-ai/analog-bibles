# 详细步骤 - G349

将输入短路并把所有输出噪声电流经 $g_m$ 折算到输入端，即得等效输入噪声电压源 $\overline{v_i^2}$；将输入开路并把输出噪声电流经电流增益 $A_i = g_m Z_{\mathrm{in}}$ 折算到输入端，即得等效输入噪声电流源 $\overline{i_i^2}$。忽略栅极漏电流和电容后，$|Z_{\mathrm{in}}|\to\infty$，因此 $\overline{i_i^2} = 0$。

### 第 1 步 — 小信号模型与噪声源

在交流电路图中，NMOS 管构成共源级，跨导 $g_m = 1\ \mathrm{mA/V}$，漏极电阻负载 $R_L = 10\ \mathrm{k\Omega}$。忽略闪烁噪声、栅极漏电流（$I_G = 0$）以及器件电容（$C_{gs} = C_{gd} = 0$）后，输入阻抗为无穷大（$Z_{\mathrm{in}}\to\infty$），电路中仅有两个互不相关的噪声电流源位于输出节点：

- 漏源之间的 MOSFET 沟道热噪声：$\overline{i_d^2} = 4kT\frac{2}{3}g_m\Delta f$。
- 与 $R_L$ 并联的负载电阻热噪声：$\overline{i_L^2} = (4kT/R_L)\Delta f$。

（题目未给出有限的无噪输出电阻 $r_o$；即使将 $r_o$ 并联在 $R_L$ 上，它对信号电流和输出端噪声电流的缩放比例相同，在折算到输入端时会完全消去。）

### 第 2 步 — 等效输入噪声电压

将含噪电路的输入端短路，使 $v_{gs} = 0$。由于 $i_d$ 与 $i_L$ 统计独立，输出均方噪声电压为 $\overline{v_{o,n}^2} = (\overline{i_d^2} + \overline{i_L^2})R_L^2$（等价地，输出短路均方噪声电流为 $\overline{i_{o,n}^2} = \overline{i_d^2} + \overline{i_L^2}$）。

在无噪电路中将输入短路并施加串联输入噪声电压源 $v_i$，则 $v_{gs} = v_i$，产生漏极电流 $g_m v_i$ 和输出电压 $v_o = -g_m R_L v_i$（电压增益幅值 $|A_v| = g_m R_L = 10$）。令两者输出噪声功率相等，得 $\overline{v_i^2} = \overline{v_{o,n}^2}/(g_m R_L)^2 = (\overline{i_d^2} + \overline{i_L^2})/g_m^2$：

$$
\frac{\overline{v_i^2}}{\Delta f} = 4kT\,\frac{2}{3g_m} + \frac{4kT}{g_m^2 R_L} = 4kT\left(\frac{2}{3g_m} + \frac{1}{g_m^2 R_L}\right).
$$

代入 $g_m = 1\ \mathrm{mA/V} = 10^{-3}\ \mathrm{A/V}$、$R_L = 10\ \mathrm{k\Omega} = 10^4\ \Omega$，各等效输入噪声电阻项为

$$
\frac{2}{3g_m} = \frac{2000}{3}\ \Omega \approx 667\ \Omega, \qquad
\frac{1}{g_m^2 R_L} = \frac{1}{(10^{-3}\ \mathrm{A/V})^2(10^4\ \Omega)} = 100\ \Omega.
$$

用未舍入中间值并取 $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ 计算（注意 $(\mathrm{V\cdot C})\cdot\Omega = \mathrm{V^2/Hz}$）：

$$
\frac{\overline{v_i^2}}{\Delta f} = (1.66\times10^{-20}\ \mathrm{V\cdot C})\left(\frac{2000}{3} + 100\right)\ \Omega
= (1.66\times10^{-20}\ \mathrm{V\cdot C})\left(\frac{2300}{3}\ \Omega\right)
\approx 1.27\times10^{-17}\ \mathrm{V^2/Hz}
\quad(\approx 3.57\ \mathrm{nV/\sqrt{Hz}} \approx 3.6\ \mathrm{nV/\sqrt{Hz}}).
$$

沟道热噪声占主导，为 $1.11\times10^{-17}\ \mathrm{V^2/Hz}$（约 $3.33\ \mathrm{nV/\sqrt{Hz}}$，占总噪声的 87%）。负载电阻贡献 $1.66\times10^{-18}\ \mathrm{V^2/Hz}$（占总噪声的 13%）；由于电压增益只有 $g_m R_L = 10$，负载使总均方输入噪声电压相对仅计沟道噪声时增加 15%。

### 第 3 步 — 等效输入噪声电流

将输入端口开路。在标准二端口等效噪声模型中（$v_i$ 串联在输入端，$i_i$ 并联在无噪放大级栅源之间），输入开路使 $v_i$ 悬空不起作用，而 $i_i$ 全部流入放大级输入阻抗 $Z_{\mathrm{in}}$，产生 $v_{gs} = i_i Z_{\mathrm{in}}$ 和输出短路电流 $i_o = g_m Z_{\mathrm{in}} i_i$（电流增益 $A_i = g_m Z_{\mathrm{in}}$）。令由此产生的输出噪声 $|g_m Z_{\mathrm{in}}|^2 \overline{i_i^2}$ 等于实际电路开路时的输出噪声 $\overline{i_d^2} + \overline{i_L^2}$，得

$$
\frac{\overline{i_i^2}}{\Delta f} = \frac{\overline{i_d^2} + \overline{i_L^2}}{|g_m Z_{\mathrm{in}}|^2 \Delta f} = \frac{1}{|Z_{\mathrm{in}}|^2}\frac{\overline{v_i^2}}{\Delta f}.
$$

由于忽略了栅极漏电流和电容效应，$|Z_{\mathrm{in}}| \to \infty$（电流增益趋于无穷大），栅极无噪声电流流入或流出，因此

$$
\frac{\overline{i_i^2}}{\Delta f} = 0.
$$

（等价地，若用任意无噪源电阻 $R_S$ 驱动栅极，实际电路中无电流流过 $R_S$，输出噪声恒为 $(\overline{i_d^2} + \overline{i_L^2})R_L^2$ 且与 $R_S$ 无关；而在等效噪声电路中，因 $Z_{\mathrm{in}}\to\infty$ 有 $v_{gs} = v_i + i_i R_S$，令两者在 $R_S\to\infty$ 时一致必然要求 $\overline{i_i^2} = 0$。）

在实际 MOS 级中，栅极漏电流会引入散粒噪声 $2qI_G\Delta f$；在高频下，有限的栅源电容 $C_{gs}$ 使输入阻抗降为 $Z_{\mathrm{in}} = 1/(j\omega C_{gs})$（电流增益变为有限值 $A_i = g_m/(j\omega C_{gs})$），从而将输出噪声电流折算为等效输入噪声电流 $\overline{i_i^2}/\Delta f = \omega^2 C_{gs}^2 (\overline{v_i^2}/\Delta f)$（此外还存在 $C_{gd}$ 反馈与分布感应栅噪声）。本题假设下这些效应均被忽略。
