# 详细步骤 - A275

在题给含右半平面（RHP）零点的两极点模型下，运放的开环电压增益为

$$
A(s) = \frac{A_0\left(1 - \dfrac{s}{z}\right)}{\left(1 + \dfrac{s}{|p_1|}\right)\left(1 + \dfrac{s}{|p_2|}\right)},
$$

其中 $p_1 < 0$ 为主极点，$p_2 < 0$ 为输出端次极点（$|p_2| = g_{m6}/C_L$），$z = g_{m6}/C_c > 0$ 为补偿电容 $C_c$ 跨接反相第二级 M6 形成前馈通路所引入的右半平面零点。直流增益很大（$A_0 \gg 1$）时，$|p_1| \ll \omega_u$，主极点在单位增益频率 $f_u = 1\ \mathrm{MHz}$ 处贡献整整 $-90^\circ$。由于零点因子为 $1 - j\omega/z$，右半平面零点带来的是相位滞后（$-\arctan(\omega/z)$），而非相位超前。$|p_2|$ 与 $z$ 均由 $g_{m6}$ 决定。

### 第 1 步 — 第二级跨导

设 p 沟道输出管 M6 工作在饱和区（忽略沟道长度调制效应，$I_6 = \frac{1}{2}K'_P(W/L)_6(V_{SG6} - |V_{TP}|)^2$），代入 $(W/L)_6 = 100/1$、$I_6 = 228\ \mu\mathrm{A}$：

$$
g_{m6} = \sqrt{2K'_P\left(\frac{W}{L}\right)_6 I_6}
= \sqrt{2(50\ \mu\mathrm{A/V^2})(100)(228\ \mu\mathrm{A})}
= 1.510\ \mathrm{mS} \approx 1.51\ \mathrm{mS}.
$$

### 第 2 步 — 输出极点与右半平面零点

使用未舍入的 $g_{m6} = 1.50997\ \mathrm{mS}$，代入 $C_L = 20\ \mathrm{pF}$ 与 $C_c = 5\ \mathrm{pF}$：

$$
|p_2| = \frac{g_{m6}}{C_L} = \frac{1.510\ \mathrm{mS}}{20\ \mathrm{pF}} = 7.55\times 10^7\ \mathrm{rad/s},
\qquad
f_{p2} = \frac{|p_2|}{2\pi} = 12.02\ \mathrm{MHz} \approx 12.0\ \mathrm{MHz},
$$

$$
z = \frac{g_{m6}}{C_c} = \frac{1.510\ \mathrm{mS}}{5\ \mathrm{pF}} = 3.02\times 10^8\ \mathrm{rad/s},
\qquad
f_z = \frac{z}{2\pi} = 48.06\ \mathrm{MHz} \approx 48.1\ \mathrm{MHz}.
$$

将角频率（$\mathrm{rad/s}$）换算为频率（$\mathrm{Hz}$）时需除以 $2\pi$。

### 第 3 步 — 1 MHz 处的相位裕度

当 $\omega \gg |p_1|$（尤其在直流增益很大、$\omega_u = 2\pi f_u$ 处）时，开环相位为

$$
\angle A(j\omega) = -\arctan\left(\frac{\omega}{|p_1|}\right) - \arctan\left(\frac{\omega}{|p_2|}\right) - \arctan\left(\frac{\omega}{z}\right)
\approx -90^\circ - \arctan\left(\frac{f}{f_{p2}}\right) - \arctan\left(\frac{f}{f_z}\right).
$$

在 $f_u = 1\ \mathrm{MHz}$ 处计算相位裕度 $\Phi_M = 180^\circ + \angle A(j\omega_u)$：

$$
\Phi_M = 90^\circ - \arctan\left(\frac{1\ \mathrm{MHz}}{12.02\ \mathrm{MHz}}\right) - \arctan\left(\frac{1\ \mathrm{MHz}}{48.06\ \mathrm{MHz}}\right)
= 90^\circ - 4.76^\circ - 1.19^\circ = 84.05^\circ \approx 84^\circ.
$$

（若用舍入值 $12.0\ \mathrm{MHz}$ 和 $48.1\ \mathrm{MHz}$ 计算，同样得到 $84.05^\circ$，保留一位小数为 $84.0^\circ$。）

该裕度对应题给的 1 MHz 单位增益交越频率，此时 $f_{p2}$ 与 $f_z$ 均高于 $f_u$ 一个十倍频程以上。作为对照，若在该运放自身的标称增益带宽积 $\mathrm{GB} = g_{m1}/(2\pi C_c) \approx 7.1\ \mathrm{MHz}$（由输入级跨导 $g_{m1} \approx 224\ \mu\mathrm{S}$ 决定）处，用同一相位公式计算则给出 $90^\circ - \arctan(7.1/12.02) - \arctan(7.1/48.06) \approx 51^\circ$。
