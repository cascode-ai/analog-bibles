# 详细步骤 - A090

识别出自偏置共源共栅拓扑，用平方律（偏置计算忽略 $\lambda$）求直流节点电压并验证所有器件均处于饱和区，再推导电流比、小信号输入和输出电阻以及两个最小电压。

### 第 1 步 — 拓扑与直流偏置

输入节点（$R$ 的上端）驱动共源共栅管 M3、M4 的栅极（$V_{G3} = V_{G4} = V_{in}$）；$R$ 的下端即 M3 的漏极，驱动 M1、M2 的栅极（$V_{G1} = V_{G2} = V_{D3}$）。由于 MOSFET 栅极不取直流电流，$I_{D1} = I_{D3} = 50\ \mu\mathrm{A}$ 的输入偏置电流全部流经 $R$、M3 和 M1。直流偏置中忽略沟道长度调制与体效应（$V_T = V_{T0} = 0.7\ \mathrm{V}$），对 M1（$W/L = 10/1$），过驱动电压 $V_{ON} = V_{GS} - V_{T0}$ 为

$$
V_{ON1} = \sqrt{\frac{2 I_{D1}}{K'(W/L)_1}} = \sqrt{\frac{2(50\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(10)}} = 0.3015\ \mathrm{V} \approx 0.302\ \mathrm{V},
$$

$$
V_{GS1} = V_{T0} + V_{ON1} = 1.0015\ \mathrm{V} \approx 1.002\ \mathrm{V}, \qquad IR = (50\ \mu\mathrm{A})(12.9\ \mathrm{k\Omega}) = 0.645\ \mathrm{V}.
$$

M3 的漏极位于 $V_{D3} = V_{GS1} = 1.002\ \mathrm{V}$，输入节点位于 $V_{in} = V_{GS1} + IR = 1.6465\ \mathrm{V} \approx 1.647\ \mathrm{V}$。由于 M3 与 M1 尺寸和电流相同（忽略体效应），有 $V_{ON3} = 0.3015\ \mathrm{V}$、$V_{GS3} = 1.0015\ \mathrm{V}$，其源极（即 M1 的漏极）位于 $V_{S3} = V_{in} - V_{GS3} = IR = 0.645\ \mathrm{V}$。于是

$$
V_{DS1} = 0.645\ \mathrm{V}, \qquad V_{DS3} = V_{D3} - V_{S3} = 1.0015 - 0.645 = 0.3565\ \mathrm{V} \approx 0.357\ \mathrm{V},
$$

两者均大于 $V_{ON} = 0.302\ \mathrm{V}$，确认 M1 和 M3 均处于饱和区。

### 第 2 步 — 电流比

M2、M4 的宽度是 M1、M3 的十倍且共用栅压（$V_{G2} = V_{G1}$，$V_{G4} = V_{G3}$）。在十倍电流（$I_{D2} = I_{D4} = 500\ \mu\mathrm{A}$）下，它们的过驱动电压（$V_{ON2} = V_{ON4} = 0.3015\ \mathrm{V}$）与栅源电压（$V_{GS2} = V_{GS4} = 1.0015\ \mathrm{V}$）均与左侧相同。因此 M4 的源极位于 $V_{DS2} = V_{G4} - V_{GS4} = 0.645\ \mathrm{V} > V_{ON2}$，M2 处于饱和区且 $V_{DS2} = V_{DS1}$，连 M1 与 M2 的 $(1 + \lambda V_{DS})$ 项也匹配。故直流电流比为

$$
\frac{I_{out}}{I_{in}} = \frac{(W/L)_2}{(W/L)_1} = \frac{100}{10} = 10,
$$

与 $500\ \mu\mathrm{A}$ 的输出偏置一致。在输出端交流短路（$v_{out} = 0$）且忽略 $g_{ds}$ 的小信号条件下，$i_{in} \approx g_{m1}v_{g1}$（见第 3 步）且 $i_{out} \approx g_{m2}v_{g1}$，因此小信号电流增益同样为 $i_{out}/i_{in} \approx g_{m2}/g_{m1} = 10$（计入 $g_{ds}$ 后偏差小于 $0.01\%$，为 $10.000$）。

### 第 3 步 — 输入电阻

$i_{in}$ 全部经 $R$ 流入 M3 的漏极（M3、M4 的栅极在低频下不取电流）。由于 M3 与 M1 串联且公共节点无其他支路，由 KCL 得 $i_{d3} = i_{d1} = i_{in}$。忽略 M1 的沟道长度调制（$g_{ds1} \ll g_{m1}$）时，$i_{d1} \approx g_{m1}v_{g1}$，其中 $v_{g1}$ 为 $R$ 下端的小信号电压。因此 $v_{g1} \approx i_{in}/g_{m1}$，$v_{in} = v_{g1} + i_{in}R$：

$$
g_{m1} = \frac{2 I_{D1}}{V_{ON1}} = \frac{2(50\ \mu\mathrm{A})}{0.3015\ \mathrm{V}} = 331.7\ \mu\mathrm{S} \approx 332\ \mu\mathrm{S},
$$

$$
R_{in} \approx R + \frac{1}{g_{m1}} = 12.9\ \mathrm{k\Omega} + 3.015\ \mathrm{k\Omega} = 15.92\ \mathrm{k\Omega} \approx 15.9\ \mathrm{k\Omega}.
$$

若在输入支路两管的小信号方程中保留 $g_{ds1}$ 与 $g_{ds3}$，则得 $R_{in} = 15.84\ \mathrm{k\Omega}$（若直流偏置亦保留完整 $(1+\lambda v_{DS})$ 项，则为 $15.80\ \mathrm{k\Omega}$，与 ngspice level 1 一致）。

### 第 4 步 — 输出电阻

求从 M4 漏极看进去的 $R_{out}$ 时，令 $i_{in} = 0$（理想 $50\ \mu\mathrm{A}$ 偏置源对交流开路）。由于 MOSFET 栅极低频不取电流，施加测试电压 $v_{out}$ 不会在输入支路产生电流，因此 $v_{g1} = v_{g2} = 0$、$v_{in} = v_{g3} = v_{g4} = 0$。从输出看进去是以 $r_{ds2}$ 作源极负反馈的 M4（忽略体效应，$g_{mb4} = 0$）：

$$
g_{m4} = \sqrt{2 K'(W/L)_4 I_{D4}} = \sqrt{2(110\ \mu\mathrm{A/V^2})(100)(500\ \mu\mathrm{A})} = 3.317\ \mathrm{mS} \approx 3.32\ \mathrm{mS},
$$

$$
r_{ds2} = r_{ds4} \approx \frac{1}{\lambda I_{D4}} = \frac{1}{(0.04\ \mathrm{V^{-1}})(500\ \mu\mathrm{A})} = 50\ \mathrm{k\Omega},
$$

$$
R_{out} = r_{ds2} + r_{ds4} + g_{m4}r_{ds4}r_{ds2} = 0.10\ \mathrm{M\Omega} + (3.317\ \mathrm{mS})(50\ \mathrm{k\Omega})^2 = 8.39\ \mathrm{M\Omega} \approx 8.4\ \mathrm{M\Omega}.
$$

仅取主项 $g_{m4}r_{ds4}r_{ds2}$ 为 $8.29\ \mathrm{M\Omega}$（$\approx 8.3\ \mathrm{M\Omega}$）。若在直流偏置和 $r_{ds} = (1+\lambda V_{DS})/(\lambda I_D)$ 中保留题给模型的 $(1+\lambda v_{DS})$ 因子，结果略有增大：在理想 $500\ \mu\mathrm{A}$ 直流工作点（$v_{OUT} = V_{D3} \approx 1.00\ \mathrm{V}$，$V_{in} = 1.643\ \mathrm{V}$）处为 $8.79\ \mathrm{M\Omega}$，在 $v_{OUT} = 1.2\ \mathrm{V}$ 处为 $8.89\ \mathrm{M\Omega}$（$\approx 8.9\ \mathrm{M\Omega}$，经 ngspice level 1 验证）。

### 第 5 步 — 最小输入和输出电压

在 $50\ \mu\mathrm{A}$ 偏置电流下（第 1 步已验证 M1 和 M3 均饱和），输入节点位于 $V_{GS1} + IR$，因此

$$
V_{MIN}(\text{in}) = V_{GS1} + IR = 1.0015\ \mathrm{V} + 0.645\ \mathrm{V} = 1.647\ \mathrm{V} \approx 1.65\ \mathrm{V}
$$

（直流偏置保留 $(1+\lambda v_{DS})$ 时为 $1.643\ \mathrm{V}$）。在输出侧，M2 已有 $V_{DS2} = 0.645\ \mathrm{V} > V_{ON2}$，因此随着 $v_{OUT}$ 降低，M4 先在 $v_{DS4} = V_{ON4}$ 处离开饱和区，即 $v_{OUT} = V_{G4} - V_{T0}$：

$$
V_{MIN}(\text{out}) = V_{G4} - V_{T0} = 1.6465\ \mathrm{V} - 0.7\ \mathrm{V} = 0.947\ \mathrm{V} \approx 0.95\ \mathrm{V}\;(= V_{DS2} + V_{ON4} = 0.645 + 0.3015\ \mathrm{V})
$$

（直流偏置保留 $\lambda$ 时为 $0.943\ \mathrm{V}$）。由于 $IR = 0.645\ \mathrm{V}$ 大于 $V_{ON}$，M1、M2 的 $V_{DS}$ 超出所需，$V_{MIN}(\text{out})$ 高于理想高摆幅值 $2V_{ON} = 0.60\ \mathrm{V}$；若选择 $R$ 使 $IR \approx V_{ON}$（约 $6.0\ \mathrm{k\Omega}$），即可达到该值。

| 量 | 数值 |
|---|---|
| $R_{in}$ | 15.9 kΩ |
| $i_{out}/i_{in}$ | 10 |
| $R_{out}$ | 8.4 MΩ（主项 8.3 MΩ） |
| $V_{MIN}(\text{in})$ | 1.65 V |
| $V_{MIN}(\text{out})$ | 0.95 V |
