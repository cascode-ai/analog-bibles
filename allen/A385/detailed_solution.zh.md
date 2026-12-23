# 详细步骤 - A385

对单极点开环比较器的阶跃输入，先求出线性单极点阶跃响应，并将它在整个半摆幅内所要求的斜率与压摆率 $SR$ 比较。若从起始状态到中点的全过程所要求的斜率都超过 $SR$，输出在该区间内一直处于压摆状态，传播延迟等于半摆幅除以 $SR$。

### 第 1 步 — 过驱动倍数与单极点线性估计

比较器的分辨率（使输出走完整个摆幅 $V_{OH}-V_{OL} = 1\ \mathrm{V}$ 所需的最小输入）和过驱动倍数 $k$ 分别为

$$
V_{in}(\min) = \frac{V_{OH}-V_{OL}}{A_v(0)} = \frac{1\ \mathrm{V}}{10^4} = 0.1\ \mathrm{mV},
\qquad
k = \frac{V_{in}}{V_{in}(\min)} = \frac{100\ \mathrm{mV}}{0.1\ \mathrm{mV}} = 1000.
$$

主极点位于 $\omega_p = 10^5\ \mathrm{rad/s}$，故时间常数为 $\tau_c = 1/\omega_p = 10\ \mu\mathrm{s}$。以其中一个输出状态为起点（令相对 $V_{OL}$ 的输出变化量为 $\Delta v_{out}$，满足 $\Delta v_{out}(0)=0$），未限幅的单极点线性阶跃响应为

$$
\Delta v_{out}(t) = A_v(0)V_{in}\left(1 - e^{-t/\tau_c}\right),
$$

其渐近变化量为 $A_v(0)V_{in} = 10^4 \times 0.1\ \mathrm{V} = 1000\ \mathrm{V}$。走完半摆幅 $(V_{OH}-V_{OL})/2 = 0.5\ \mathrm{V}$——即 $A_v(0)V_{in}$ 的 $1/(2k) = 1/2000$——所需的线性时间为

$$
t_{p,\mathrm{lin}} = \tau_c\ln\frac{2k}{2k-1} = (10\ \mu\mathrm{s})\ln\frac{2000}{1999} = 5.001\ \mathrm{ns} \approx 5.00\ \mathrm{ns}.
$$

### 第 2 步 — 所需斜率与压摆率的比较

由一阶单极点线性微分方程 $\tau_c\,d(\Delta v_{out})/dt + \Delta v_{out} = A_v(0)V_{in}$，线性响应在 $t=0$（$\Delta v_{out}=0$）处的初始斜率为

$$
\left.\frac{d(\Delta v_{out})}{dt}\right|_{t=0} = \frac{A_v(0)V_{in}}{\tau_c} = A_v(0)V_{in}\omega_p = (1000\ \mathrm{V})(10^5\ \mathrm{s^{-1}}) = 100\ \mathrm{V/\mu s}.
$$

在整个 $0.5\ \mathrm{V}$ 半摆幅区间（$\Delta v_{out} \in [0,\,0.5\ \mathrm{V}]$）内，线性方程所要求的斜率始终保持在

$$
\left.\frac{d(\Delta v_{out})}{dt}\right|_{\mathrm{lin}} = \frac{A_v(0)V_{in} - \Delta v_{out}}{\tau_c} \ge \frac{1000\ \mathrm{V} - 0.5\ \mathrm{V}}{10\ \mu\mathrm{s}} = 99.95\ \mathrm{V/\mu s},
$$

相对初始斜率仅下降 $0.05\%$（即便按时域线性响应在整个 $0.100\ \mu\mathrm{s}$ 实际压摆时间内评估，$e^{-t/\tau_c} \ge e^{-0.01} \approx 0.990$，斜率仍高达 $99.0\ \mathrm{V/\mu s}$）。等价地，当输入阶跃超过压摆起始阈值 $V_{in,\mathrm{slew}} = SR/[A_v(0)\omega_p] = (5\ \mathrm{V/\mu s})/(10^9\ \mathrm{s^{-1}}) = 5\ \mathrm{mV}$（$k=50$）时即进入压摆。由于 $V_{in} = 100\ \mathrm{mV} = 20\,V_{in,\mathrm{slew}}$，整个半摆幅内所需斜率都是 $5\ \mathrm{V/\mu s}$ 压摆率的二十倍，因此输出从起点到中点一直处于压摆状态，$5.00\ \mathrm{ns}$ 的线性估计值无法达到。

### 第 3 步 — 压摆受限的传播延迟

以恒定压摆率 $SR = 5\ \mathrm{V/\mu s}$ 变化时，输出走完 $1\ \mathrm{V}$ 摆幅的一半所需时间为

$$
t_p = \frac{(V_{OH}-V_{OL})/2}{SR} = \frac{0.5\ \mathrm{V}}{5\ \mathrm{V/\mu s}} = 0.100\ \mu\mathrm{s} = 100\ \mathrm{ns}.
$$

一旦输入阶跃超过 $5\ \mathrm{mV}$ 压摆阈值（使输出在整个半摆幅内都处于压摆状态），继续增大过驱动——例如从 $10\ \mathrm{mV}$ 增至 $100\ \mathrm{mV}$——不再缩短传播延迟，延迟始终保持在 $0.100\ \mu\mathrm{s}$。（即便在压摆期间保留有限极点对应的 $v_{out}/\tau_c$ 项，取 $SR\,\tau_c = 50\ \mathrm{V}$ 求解 $\tau_c\,\dot{v}_{out} + v_{out} = SR\,\tau_c$，从 $0$ 到 $0.5\ \mathrm{V}$ 得 $\tau_c\ln[50/(50-0.5)] = 0.1005\ \mu\mathrm{s}$，从 $-0.5\ \mathrm{V}$ 到 $0$ 得 $\tau_c\ln(50.5/50) = 0.0995\ \mu\mathrm{s}$，均在 $0.100\ \mu\mathrm{s}$ 的 $\pm 0.5\%$ 以内。）
