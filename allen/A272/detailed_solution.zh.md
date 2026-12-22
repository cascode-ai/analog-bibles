# 详细步骤 - A272

在 [图 1] 所示的密勒补偿两级运放中，有源电流镜负载 M3–M4 将差分输入对管 M1–M2 两条支路的信号合并，使第一级的短路输出电流为 $g_{m1}v_{id}$。在主极点之上（并假设非主极点与右半平面零点位于单位增益频率之上），补偿电容 $C_c$ 主导第一级输出节点，因此 $g_{m1}v_{id}$ 流过 $C_c$，开环增益按 $|A_v(j\omega)| \approx g_{m1}/(\omega C_c)$ 下降。令 $|A_v(j\omega)| = 1$，得角频率形式的单位增益带宽 $\omega_{GB} = g_{m1}/C_c$（rad/s）和频率形式 $\mathrm{GB} = g_{m1}/(2\pi C_c)$（Hz）。

### 第 1 步 — 输入跨导

所有晶体管工作在饱和区时，匹配的输入对管 M1–M2 各流过一半尾电流：$I_{D1} = I_5/2 = 45.7\ \mu\mathrm{A}/2 = 22.85\ \mu\mathrm{A}$。由饱和区平方律模型得：

$$
g_{m1}=\sqrt{2K'_N\left(\frac{W}{L}\right)_1\frac{I_5}{2}}=\sqrt{2(110\ \mu\mathrm{A/V^2})(10)(22.85\ \mu\mathrm{A})}=224.2\ \mu\mathrm{S}\approx 224\ \mu\mathrm{S}.
$$

### 第 2 步 — 单位增益带宽

保留未舍入的中间值 $g_{m1} = 224.21\ \mu\mathrm{S}$，代入 $C_c = 5\ \mathrm{pF}$：

$$
\omega_{GB}=\frac{g_{m1}}{C_c}=\frac{224.21\ \mu\mathrm{S}}{5\ \mathrm{pF}}=4.484\times10^7\ \mathrm{rad/s}\approx 4.48\times10^7\ \mathrm{rad/s},
$$

$$
\mathrm{GB}=\frac{\omega_{GB}}{2\pi}=\frac{g_{m1}}{2\pi C_c}=\frac{4.484\times10^7\ \mathrm{rad/s}}{2\pi}=7.14\ \mathrm{MHz}\approx 7.1\ \mathrm{MHz}.
$$
