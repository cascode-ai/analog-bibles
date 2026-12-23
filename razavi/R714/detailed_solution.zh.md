# 详细步骤 - R714

**思路。** 求出导线的总电阻和总电容（平板电容项随宽度增大，边缘电容项则不变），把导线的延迟按分布式 RC 线（distributed RC line）计算，$T_D = \tfrac12R_{wire}C_{wire}$（Elmore 延迟），再与 500 Ω 驱动源的集总时间常数 $R_SC_{wire}$ 进行比较。

### 第 1 步 — 导线的电阻和电容

导线共有 $L/W = 1000\ \mu\mathrm{m}/2\ \mu\mathrm{m} = 500$ 个方块，是 1 µm 宽导线的一半：

$$R_{wire} = R_\square\frac{L}{W} = (0.04\ \Omega/\square)(500) = 20\ \Omega .$$

单位长度上，平板电容部分随宽度增大，$c_{pp} = (7.0\ \mathrm{aF/\mu m^2})(2\ \mu\mathrm{m}) = 14\ \mathrm{aF/\mu m}$，而边缘电容（两侧）保持为 $c_{fr} = 30\ \mathrm{aF/\mu m}$：

$$c = 14 + 30 = 44\ \mathrm{aF/\mu m}, \qquad C_{wire} = cL = (44\ \mathrm{aF/\mu m})(1000\ \mu\mathrm{m}) = 44\ \mathrm{fF}.$$

### 第 2 步 — 导线自身的延迟（分布式 RC 线）

导线是一条分布式 RC 线，单位长度的电阻和电容分别为 $r = R_{wire}/L$ 和 $c = C_{wire}/L$。

<!-- diagram: diagram-01.cir -->

在以上完整“驱动源 + 导线”电路的 Elmore 延迟中（取连续极限 $N \to \infty$），距离 $x$ 处的电容元 $c\,dx$ 经上游总电阻 $R_S + rx$ 充电。单独分离出导线自身电阻 $rx$ 的贡献（即理想零阻抗驱动源 $R_S = 0$ 时），得到导线固有的分布式延迟：

$$T_D = \int_0^L (rx)(c\,dx) = \frac{rcL^2}{2} = \frac12R_{wire}C_{wire} = \tfrac12(20\ \Omega)(44\times10^{-15}\ \mathrm{F}) = \tfrac12(0.88\ \mathrm{ps}) = 0.44\ \mathrm{ps}.$$

（若按理想零阻抗驱动源下导线自身阶跃响应的 50% 点定义，则 $T_{50} \approx 0.38R_{wire}C_{wire} = 0.334\ \mathrm{ps} \approx 0.33\ \mathrm{ps}$；注意这是 50% 传播延迟而非时间常数，也不是包含 500 Ω 驱动源时的总延迟。）

### 第 3 步 — 驱动源的集总时间常数

$$\tau_{lumped} = R_SC_{wire} = (500\ \Omega)(44\times10^{-15}\ \mathrm{F}) = 22\ \mathrm{ps}.$$

### 第 4 步 — 比较

$$\frac{R_SC_{wire}}{T_D} = \frac{22\ \mathrm{ps}}{0.44\ \mathrm{ps}} = 50 = \frac{2R_S}{R_{wire}} = \frac{2(500)}{20}.$$

从源到导线末端的总 Elmore 延迟为

$$T_{total} = \int_0^L (R_S + rx)(c\,dx) = R_SC_{wire} + \tfrac12R_{wire}C_{wire} = 22 + 0.44 = 22.44\ \mathrm{ps} \approx 22.4\ \mathrm{ps},$$

其中导线自身电阻的贡献只占 $0.44/22.44 \approx 2\%$（类似地，完整电路精确的 50% 阶跃响应延迟约为 $15.6\ \mathrm{ps}$，相比集总值 $\ln 2 \cdot R_SC_{wire} \approx 15.25\ \mathrm{ps}$ 仅增加约 $2.3\%$）：延迟由驱动源对导线电容的充电决定。

**与 1 µm 宽导线的比较**（长度和层相同）：

| 宽度 | $R_{wire}$ | $C_{wire}$ | $\tfrac12R_{wire}C_{wire}$ | $R_SC_{wire}$ | 总计 |
|---|---|---|---|---|---|
| 1 µm | 40 Ω | 37 fF | 0.74 ps | 18.5 ps | 19.24 ps |
| 2 µm | 20 Ω | 44 fF | 0.44 ps | 22 ps | 22.44 ps |

加宽使电阻减半（$40\ \Omega \to 20\ \Omega$）、底面平板电容加倍（$7\ \mathrm{fF} \to 14\ \mathrm{fF}$），而边缘电容保持在 $30\ \mathrm{fF}$ 不变。因此总电容只增大 19%（$37\ \mathrm{fF} \to 44\ \mathrm{fF}$），导线自身的延迟下降。然而在 500 Ω 驱动源下，起主导作用的 $R_SC_{wire}$ 会因附加电容而**增大**，因此较宽的导线总体上反而更慢。只有当导线电阻相对驱动源电阻足够大时，加宽才有好处（具体而言，对 $T_{total}$ 关于 $W$ 求极值可知仅当 $R_{wire}C_{fr}/2 > R_SC_{pp}$ 时加宽能减小总延迟，对该 1,000 µm 导线仅在 $W < W_{opt} \approx 0.41\ \mu\mathrm{m}$ 时成立）。

### 结果

- $R_{wire} = 20\ \Omega$，$C_{wire} = 14 + 30 = 44\ \mathrm{fF}$。
- 分布式导线延迟 $T_D = \tfrac12R_{wire}C_{wire} = 0.44\ \mathrm{ps}$（按理想源驱动下导线自身的 50% 阶跃延迟计约为 $0.33\ \mathrm{ps}$）。
- 集总时间常数 $R_SC_{wire} = 22\ \mathrm{ps}$，是 $T_D$ 的 **50 倍**；从源到末端的总 Elmore 延迟 $T_{total} = 22.44\ \mathrm{ps} \approx 22.4\ \mathrm{ps}$。

导线自身的延迟可以忽略；驱动源起主导作用。

**常见错误。** 让边缘电容随宽度成比例增大（得到 60 aF/µm）。边缘电容来自两个边缘，并且是按单位长度给出的；只有平板电容部分会加倍。

**常见错误。** 认为较宽的导线电阻更大，或用 $W/L$ 作为方块数。较宽的导线方块数**更少**（$L/W = 500$），因此电阻是 1 µm 宽导线的一半。

**常见错误。** 断定加宽导线会使信号变快。加宽减小的只是很小的分布项，而起主导作用的 $R_SC_{wire}$ 会随附加电容而增大。
