# 详细步骤 - A320

利用调零电阻将密勒补偿零点移至左半平面以抵消第二个极点后，开环频率响应简化为主极点加上两个高频极点。在单位增益反馈下令相位裕度为 $60^\circ$ 即可求得 $\mathrm{GB}$，再由 $\mathrm{GB} = g_{m1}/C_c$ 求得 $C_c$。最后再校核在精确单位增益交越频率处计算相位时带来的微小修正。

### 第 1 步 — 开环传递函数与零极点抵消

抵消之前，补偿后的两级运放小信号开环电压增益包含主极点 $p_1$、第二个极点 $p_2 = -10\times10^6\ \mathrm{rad/s}$、两个高频极点 $p_3 = p_4 = -100\times10^6\ \mathrm{rad/s} = -10^8\ \mathrm{rad/s}$ 以及补偿零点 $z_1$：

$$
A(s) = \frac{A_0\left(1 - \dfrac{s}{z_1}\right)}{\left(1 - \dfrac{s}{p_1}\right)\left(1 - \dfrac{s}{p_2}\right)\left(1 - \dfrac{s}{p_3}\right)\left(1 - \dfrac{s}{p_4}\right)},
$$

其中 $A_0$ 为直流开环增益。

在反相第二级（跨导为 $g_{m\mathrm{II}}$）两端串联调零电阻 $R_z$ 与补偿电容 $C_c$ 时，补偿零点位于

$$
z_1 = \frac{1}{C_c\left(\dfrac{1}{g_{m\mathrm{II}}} - R_z\right)}.
$$

当 $R_z = 0$ 时，$z_1 = +g_{m\mathrm{II}}/C_c$ 位于右半平面。取 $R_z > 1/g_{m\mathrm{II}}$ 可将 $z_1$ 移至左半平面；调节 $R_z$ 使 $z_1 = p_2 = -10\times10^6\ \mathrm{rad/s}$（同时负载电容 $C_L$ 保持不变，使调整 $C_c$ 时 $p_2 \approx -g_{m\mathrm{II}}/C_L$ 位置不变），$(1 - s/z_1)$ 与 $(1 - s/p_2)$ 相互抵消，剩余开环传递函数为

$$
A(s) = \frac{A_0}{\left(1 - \dfrac{s}{p_1}\right)\left(1 + \dfrac{s}{10^8\ \mathrm{rad/s}}\right)^2}.
$$

在远高于主极点的频率处（$\omega \gg |p_1|$，设直流增益满足 $A_0 \gg 1$），有 $1 - j\omega/p_1 \approx j\omega/|p_1|$。记增益带宽积 $\mathrm{GB} = A_0|p_1|$，则

$$
A(j\omega) \approx \frac{\mathrm{GB}}{j\omega\left(1 + j\dfrac{\omega}{10^8\ \mathrm{rad/s}}\right)^2},
\qquad
\angle A(j\omega) \approx -90^\circ - 2\tan^{-1}\!\left(\frac{\omega}{10^8\ \mathrm{rad/s}}\right).
$$

### 第 2 步 — 60° 相位裕度对应的 GB

在单位增益反馈（$\beta = 1$）下，相位裕度定义为 $\mathrm{PM} = 180^\circ + \angle A(j\omega_u)$，其中 $\omega_u$ 为单位增益交越频率。采用教材标准近似 $\omega_u \approx \mathrm{GB}$（忽略高频极点在 $\omega = \mathrm{GB}$ 处引入的微小幅值衰减），令 $\mathrm{PM} = 60^\circ$：

$$
180^\circ - 90^\circ - 2\tan^{-1}\!\left(\frac{\mathrm{GB}}{10^8\ \mathrm{rad/s}}\right) = 60^\circ
\;\Rightarrow\;
2\tan^{-1}\!\left(\frac{\mathrm{GB}}{10^8\ \mathrm{rad/s}}\right) = 30^\circ
\;\Rightarrow\;
\tan^{-1}\!\left(\frac{\mathrm{GB}}{10^8\ \mathrm{rad/s}}\right) = 15^\circ.
$$

代入精确值 $\tan 15^\circ = 2 - \sqrt{3} \approx 0.26795$，得

$$
\mathrm{GB} = 10^8\tan 15^\circ \approx 26.795\times10^6\ \mathrm{rad/s} \approx 26.8\times10^6\ \mathrm{rad/s},
$$

换算为赫兹频率为

$$
f_{\mathrm{GB}} = \frac{\mathrm{GB}}{2\pi} = \frac{26.795\times10^6\ \mathrm{rad/s}}{2\pi} \approx 4.265\ \mathrm{MHz} \approx 4.26\ \mathrm{MHz}.
$$

### 第 3 步 — 补偿电容

对于密勒补偿的两级运放，直流增益为 $A_0 = g_{m1}R_{\mathrm{I}}\,g_{m\mathrm{II}}R_{\mathrm{II}}$，经密勒效应倍增后的主极点为 $|p_1| \approx (g_{m\mathrm{II}}R_{\mathrm{I}}R_{\mathrm{II}}C_c)^{-1}$，因此 $\mathrm{GB} = A_0|p_1| = g_{m1}/C_c$。代入 $g_{m1} = 500\ \mu\mathrm{A/V} = 500\ \mu\mathrm{S}$ 与未舍入的 $\mathrm{GB} \approx 26.795\times10^6\ \mathrm{rad/s}$，得

$$
C_c = \frac{g_{m1}}{\mathrm{GB}} = \frac{500\times10^{-6}\ \mathrm{S}}{26.795\times10^6\ \mathrm{rad/s}} \approx 18.66\ \mathrm{pF} \approx 18.7\ \mathrm{pF}.
$$

### 第 4 步 — 精确单位增益交越频率校核

由于位于 $-10^8\ \mathrm{rad/s}$ 的两个高频极点在交越频率附近也会使开环幅值略有下降，若改为在真实单位增益频率 $\omega_u$ 处同时严格满足 $\angle A(j\omega_u) = -120^\circ$ 与 $|A(j\omega_u)| = 1$，相位条件仍确定 $\omega_u = 10^8\tan 15^\circ \approx 26.795\ \mathrm{Mrad/s}$（$4.26\ \mathrm{MHz}$），而在该频率处两个高频极点造成的幅值衰减倍数为

$$
\left|1 + j\frac{\omega_u}{10^8\ \mathrm{rad/s}}\right|^2 = 1 + \tan^2 15^\circ = \sec^2 15^\circ \approx 1.0718 \quad (-0.60\ \mathrm{dB}).
$$

因此由 $|A(j\omega_u)| = \dfrac{\mathrm{GB}}{\omega_u\sec^2 15^\circ} = 1$ 解得

$$
\mathrm{GB} = \frac{g_{m1}}{C_c} = \omega_u\sec^2 15^\circ \approx 28.72\times10^6\ \mathrm{rad/s} \approx 28.7\ \mathrm{Mrad/s}\ (4.57\ \mathrm{MHz}),
$$

$$
C_c = \frac{g_{m1}}{\mathrm{GB}} = \frac{500\times10^{-6}\ \mathrm{S}}{28.72\times10^6\ \mathrm{rad/s}} \approx 17.41\ \mathrm{pF} \approx 17.4\ \mathrm{pF}.
$$

反之，若仍采用标准教材设计值 $\mathrm{GB} \approx 26.8\ \mathrm{Mrad/s}$（$C_c \approx 18.7\ \mathrm{pF}$），实际交越频率会略微下移至 $\omega_u \approx 25.2\ \mathrm{Mrad/s}$，对应的实际相位裕度为 $\mathrm{PM} \approx 61.7^\circ$，略偏保守。
