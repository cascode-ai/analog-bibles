# 详细步骤 - A363

每个开启电压都是使该级尾电流管恰好处于饱和边缘的共模电平。n 沟道级的输入栅极比尾节点高 $V_{GS}$，因此在低 $V_{icm}$ 时 MN5 退出饱和（该级开始关断）；p 沟道级的输入栅极比其尾节点低 $V_{SG}$，因此在高 $V_{icm}$ 时 MP5 退出饱和（该级开始关断）。由饱和电压和阈值电压计算两者。

### 第 1 步 — 饱和电压

用 $V_{ON}=\sqrt{2I_D/[K'(W/L)]}$，$W/L=10$，每个尾电流管（MN5、MP5）电流为 $100\ \mu\mathrm{A}$，对称输入对的每个输入管（MN1、MN2、MP1、MP2）电流为 $50\ \mu\mathrm{A}$：

$$
V_{DSN5}(\mathrm{sat})=\sqrt{\frac{2(100\ \mu\mathrm A)}{(110\ \mu\mathrm{A/V^2})(10)}}\approx 0.4264\ \mathrm V,\qquad
V_{ON,N1}=\sqrt{\frac{2(50\ \mu\mathrm A)}{(110\ \mu\mathrm{A/V^2})(10)}}\approx 0.3015\ \mathrm V,
$$
$$
V_{SDP5}(\mathrm{sat})=\sqrt{\frac{2(100\ \mu\mathrm A)}{(50\ \mu\mathrm{A/V^2})(10)}}\approx 0.6325\ \mathrm V,\qquad
V_{ON,P1}=\sqrt{\frac{2(50\ \mu\mathrm A)}{(50\ \mu\mathrm{A/V^2})(10)}}\approx 0.4472\ \mathrm V .
$$

### 第 2 步 — n 沟道开启电压

只要 MN5 的漏极（即 MN1/MN2 的公共源极）比地高至少 $V_{DSN5}(\mathrm{sat})$，MN5 就保持饱和。忽略体效应时，栅极再高一个 $V_{GSN1}=V_{TN}+V_{ON,N1}$：

$$
V_{onn}=V_{DSN5}(\mathrm{sat})+V_{TN}+V_{ON,N1}\approx 0.4264+0.7+0.3015=1.4279\ \mathrm V\approx 1.43\ \mathrm V .
$$

共模电平低于此值时，MN5 进入线性区，n 沟道级不能再使 MN1、MN2 和 MN5 都保持饱和（当 $V_{icm}\le V_{TN}=0.7\ \mathrm V$ 时电流降至零）。

### 第 3 步 — p 沟道开启电压

只要 MP1/MP2 的公共源极比 $V_{DD}$ 低至少 $V_{SDP5}(\mathrm{sat})$，MP5 就保持饱和；忽略体效应时，栅极再低一个 $V_{SGP1}=|V_{TP}|+V_{ON,P1}$：

$$
V_{onp}=V_{DD}-V_{SDP5}(\mathrm{sat})-|V_{TP}|-V_{ON,P1}\approx V_{DD}-0.6325-0.7-0.4472=V_{DD}-1.7797\ \mathrm V\approx V_{DD}-1.78\ \mathrm V .
$$

共模电平高于此值时，MP5 进入线性区，p 沟道级不能再使 MP1、MP2 和 MP5 都保持饱和（当 $V_{icm}\ge V_{DD}-|V_{TP}|=V_{DD}-0.7\ \mathrm V$ 时电流降至零）。例如 $V_{DD}=2.5\ \mathrm V$ 时 $V_{onp}\approx 0.72\ \mathrm V$。

### 第 4 步 — 重叠区或死区

由于所有器件宽长比均为 $W/L=10$ 且由同一组 M6/M7 电流镜偏置（$V_{SDN3}(\mathrm{sat})=V_{SDP5}(\mathrm{sat})\approx 0.6325\ \mathrm V < V_{TN}$，$V_{DSP3}(\mathrm{sat})=V_{DSN5}(\mathrm{sat})\approx 0.4264\ \mathrm V < |V_{TP}|$），另一侧电源轨处的饱和边界实际超出了电源轨（假设后级求和电路留出足够漏极裕量，n 沟道级上限为 $V_{DD}-V_{SDN3}(\mathrm{sat})+V_{TN}\approx V_{DD}+0.068\ \mathrm V$，p 沟道级下限为 $V_{DSP3}(\mathrm{sat})-|V_{TP}|\approx -0.274\ \mathrm V$）。因此，只有当 $V_{onp}\ge V_{onn}$ 时两级合起来才能覆盖整个 $[0,V_{DD}]$ 范围，即

$$
V_{DD}\ge V_{onn}+(V_{DD}-V_{onp})\approx 1.4279+1.7797=3.2076\ \mathrm V\approx 3.21\ \mathrm V .
$$

$V_{DD}>3.21\ \mathrm V$ 时，两级在 $V_{onn}$ 与 $V_{onp}$ 之间都导通。$V_{DD}<3.21\ \mathrm V$ 时出现死区（dead zone）$V_{onp}<V_{icm}<V_{onn}$，其中两级都不能完全导通；$V_{DD}=2.5\ \mathrm V$ 时死区从 $0.72\ \mathrm V$ 延伸到 $1.43\ \mathrm V$。
