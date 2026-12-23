# 详细步骤 - A261

把三个紧密聚集的高阶极点建模为位于 $p_2 \approx p_3 \approx p_4 = -1\times 10^9\ \mathrm{rad/s}$ 的三个重合左半平面（LHP）极点，各自贡献一份相位滞后。在单位反馈（$F = 1$）下，开环传递函数为

$$
A_v(s) = \frac{A_v(0)}{(1 - s/p_1)(1 + s/10^9)^3}.
$$

在标准主极点近似下，将单位增益交越频率近似为增益带宽积 $\omega_u \approx GB = A_v(0)|p_1|$（忽略高阶极点在 $\omega = GB$ 处的轻微幅值衰减）。相位裕度指标由此确定 $GB$，直流增益确定主极点 $p_1$，输出电阻再将 $|p_1|$ 换算为负载电容 $C_L$。

### 第 1 步 — 60° 相位裕度所需的 GB

在单位反馈与高直流增益条件下（$A_v(0) = 10^4$，故 $\arctan(GB/|p_1|) = \arctan(10^4) = 89.994^\circ \approx 90^\circ$），主极点在 $\omega = GB$ 处贡献约 $90^\circ$ 相位滞后，三个高阶极点各贡献 $\arctan(GB/10^9)$：

$$
\Phi_M = 180^\circ - 90^\circ - 3\arctan\!\left(\frac{GB}{10^9\ \mathrm{rad/s}}\right) = 60^\circ
\quad\Rightarrow\quad
\arctan\!\left(\frac{GB}{10^9\ \mathrm{rad/s}}\right) = 10^\circ.
$$

解得 $GB$（保留更多有效数字供后续代入）：

$$
GB = 10^9\tan 10^\circ\ \mathrm{rad/s} = 1.7633\times 10^8\ \mathrm{rad/s},\qquad
f_{GB} = \frac{GB}{2\pi} = 28.06\ \mathrm{MHz} \approx 28.1\ \mathrm{MHz}.
$$

### 第 2 步 — 主极点

$80\ \mathrm{dB}$ 的低频电压增益对应 $A_v(0) = 10^{80/20} = 10^4\ \mathrm{V/V}$。由 $GB = A_v(0)|p_1|$ 可得

$$
|p_1| = \frac{GB}{A_v(0)} = \frac{1.7633\times 10^8\ \mathrm{rad/s}}{10^4} = 1.7633\times 10^4\ \mathrm{rad/s},
$$

因此该左半平面主极点位于

$$
p_1 \approx -1.76\times 10^4\ \mathrm{rad/s}
\qquad
\left(\frac{|p_1|}{2\pi} = 2.81\ \mathrm{kHz}\right).
$$

### 第 3 步 — 负载电容

自补偿运放的主极点由高阻输出端的输出电阻 $R_{out}$ 与负载电容 $C_L$ 共同决定（忽略输出端其他电容），即 $p_1 = -1/(R_{out}C_L)$，$|p_1| = 1/(R_{out}C_L)$：

$$
C_L = \frac{1}{R_{out}|p_1|}
= \frac{1}{(10\ \mathrm{M\Omega})(1.7633\times 10^4\ \mathrm{rad/s})}
= 5.671\ \mathrm{pF} \approx 5.67\ \mathrm{pF}.
$$

### 第 4 步 — 合理性检查与精确四极点交越校核

$C_L$ 增大会压低 $|p_1|$ 与 $GB$，从而增大相位裕度；$C_L$ 减小则会把 $GB$ 推向 $-1\times 10^9\ \mathrm{rad/s}$ 处的高阶极点簇，使相位裕度减小。

为定量检验 $\omega_u \approx GB$ 近似的误差，注意到在 $\omega = GB = 1.7633\times 10^8\ \mathrm{rad/s}$ 处，三个高阶极点会使环路增益幅值衰减

$$
\left[1 + \left(\frac{GB}{10^9}\right)^2\right]^{-3/2} = \cos^3 10^\circ = 0.9551 \quad (-0.40\ \mathrm{dB}).
$$

因此，取 $C_L = 5.67\ \mathrm{pF}$ 时，真实单位增益交越频率略降至 $\omega_u = 1.690\times 10^8\ \mathrm{rad/s}$（$f_u = 26.9\ \mathrm{MHz}$），实际相位裕度略偏保守，为 $\Phi_M = 61.2^\circ$。反之，若严格联立 $|A_v(j\omega_u)| = 1$ 与 $\Phi_M(\omega_u) = 60.0^\circ$ 求解四极点传递函数，则得 $\omega_u = 1.764\times 10^8\ \mathrm{rad/s}$（$f_u = 28.1\ \mathrm{MHz}$）、外推 $GB = A_v(0)|p_1| \approx \omega_u/\cos^3 10^\circ = 1.847\times 10^8\ \mathrm{rad/s}$（$29.4\ \mathrm{MHz}$）、$p_1 = -1.85\times 10^4\ \mathrm{rad/s}$（$|p_1|/(2\pi) = 2.94\ \mathrm{kHz}$）以及 $C_L = 5.42\ \mathrm{pF}$（约小 $4.5\%$）。
