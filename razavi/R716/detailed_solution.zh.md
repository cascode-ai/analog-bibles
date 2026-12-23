# 详细步骤 - R716

**思路。** 在尺寸相同的前提下用铜替代铝，会使导体电阻率减半，从而使每一层的方块电阻减半，而对衬底电容（仅由几何尺寸和介质决定）保持不变。按各层最小宽度计算长 $1000\ \mu\mathrm{m}$ 导线的电阻、电容和分布式线延迟 $T_D = \tfrac12 R_{\mathrm{wire}}C_{\mathrm{wire}}$，选出延迟最小的一层。

### 第 1 步 — 新的方块电阻与延迟公式

由 $R_\square = \rho/t$，在金属膜厚 $t$ 不变且 $\rho_{\mathrm{Cu}} \approx \tfrac12\rho_{\mathrm{Al}}$ 时，各层方块电阻均减半（$R_{\square,\mathrm{Cu}} = \tfrac12 R_{\square,\mathrm{Al}}$）：

- 金属 1–3：$\tfrac12(80\ \mathrm{m}\Omega/\square) = 40\ \mathrm{m}\Omega/\square = 0.04\ \Omega/\square$；
- 金属 4：$\tfrac12(40\ \mathrm{m}\Omega/\square) = 20\ \mathrm{m}\Omega/\square = 0.02\ \Omega/\square$。

由于导线几何尺寸与介质间距不变，$C_{pp}$ 与 $C_f$ 不受金属材料更换的影响。对于长 $L = 1000\ \mu\mathrm{m}$、宽 $W$ 的导线，

$$R_{\mathrm{wire}} = R_\square\frac{L}{W}, \qquad C_{\mathrm{wire}} = (C_{pp}W + C_f)L,$$

其中题给的边缘电容 $C_f$ 已是两侧合计的单位长度电容。将均匀互连线建模为分布式 $RC$ 线，其 Elmore 延迟为

$$T_D = \frac{1}{2}R_{\mathrm{wire}}C_{\mathrm{wire}} = \frac{1}{2}R_\square L^2\left(C_{pp} + \frac{C_f}{W}\right).$$

（均匀分布式 $RC$ 线的 50% 阶跃响应延迟为 $\approx 0.38\,R_{\mathrm{wire}}C_{\mathrm{wire}}$，集总 $RC$ 时间常数为 $R_{\mathrm{wire}}C_{\mathrm{wire}}$；由于这些指标均与 $R_{\mathrm{wire}}C_{\mathrm{wire}}$ 严格成正比，最优金属层的选择与比例系数无关。）

### 第 2 步 — 金属 1（$W = 0.35\ \mu\mathrm{m}$，$R_{\square,\mathrm{Cu}} = 40\ \mathrm{m}\Omega/\square$）

$$
\begin{aligned}
R &= 0.04\ \Omega/\square \times \frac{1000\ \mu\mathrm{m}}{0.35\ \mu\mathrm{m}} = \frac{800}{7}\ \Omega \approx 114.3\ \Omega,\\
C &= (30\times 0.35 + 80)\ \mathrm{aF}/\mu\mathrm{m} \times 1000\ \mu\mathrm{m} = (10.5 + 80)\ \mathrm{fF} = 90.5\ \mathrm{fF},\\
T_D &= \frac{1}{2}\left(\frac{800}{7}\ \Omega\right)(90.5\ \mathrm{fF}) \approx 5.17\ \mathrm{ps}.
\end{aligned}
$$

### 第 3 步 — 金属 2（$W = 0.45\ \mu\mathrm{m}$，$R_{\square,\mathrm{Cu}} = 40\ \mathrm{m}\Omega/\square$）

$$
\begin{aligned}
R &= 0.04\ \Omega/\square \times \frac{1000\ \mu\mathrm{m}}{0.45\ \mu\mathrm{m}} = \frac{800}{9}\ \Omega \approx 88.9\ \Omega,\\
C &= (15\times 0.45 + 50)\ \mathrm{aF}/\mu\mathrm{m} \times 1000\ \mu\mathrm{m} = (6.75 + 50)\ \mathrm{fF} = 56.75\ \mathrm{fF},\\
T_D &= \frac{1}{2}\left(\frac{800}{9}\ \Omega\right)(56.75\ \mathrm{fF}) \approx 2.52\ \mathrm{ps}.
\end{aligned}
$$

### 第 4 步 — 金属 3（$W = 0.50\ \mu\mathrm{m}$，$R_{\square,\mathrm{Cu}} = 40\ \mathrm{m}\Omega/\square$）

$$
\begin{aligned}
R &= 0.04\ \Omega/\square \times \frac{1000\ \mu\mathrm{m}}{0.50\ \mu\mathrm{m}} = 80.0\ \Omega,\\
C &= (9.0\times 0.50 + 40)\ \mathrm{aF}/\mu\mathrm{m} \times 1000\ \mu\mathrm{m} = (4.5 + 40)\ \mathrm{fF} = 44.5\ \mathrm{fF},\\
T_D &= \frac{1}{2}(80.0\ \Omega)(44.5\ \mathrm{fF}) = 1.78\ \mathrm{ps}.
\end{aligned}
$$

### 第 5 步 — 金属 4（$W = 0.60\ \mu\mathrm{m}$，$R_{\square,\mathrm{Cu}} = 20\ \mathrm{m}\Omega/\square$）

$$
\begin{aligned}
R &= 0.02\ \Omega/\square \times \frac{1000\ \mu\mathrm{m}}{0.60\ \mu\mathrm{m}} = \frac{100}{3}\ \Omega \approx 33.3\ \Omega,\\
C &= (7.0\times 0.60 + 30)\ \mathrm{aF}/\mu\mathrm{m} \times 1000\ \mu\mathrm{m} = (4.2 + 30)\ \mathrm{fF} = 34.2\ \mathrm{fF},\\
T_D &= \frac{1}{2}\left(\frac{100}{3}\ \Omega\right)(34.2\ \mathrm{fF}) = 0.570\ \mathrm{ps}.
\end{aligned}
$$

### 第 6 步 — 比较

| 层 | $R$ (Cu) | $C$ | $T_D$ (Cu) | $T_D$（Al，供参考） |
|---|---|---|---|---|
| 金属 1 | 114.3 Ω | 90.5 fF | 5.17 ps | 10.34 ps |
| 金属 2 | 88.9 Ω | 56.75 fF | 2.52 ps | 5.04 ps |
| 金属 3 | 80.0 Ω | 44.5 fF | 1.78 ps | 3.56 ps |
| 金属 4 | 33.3 Ω | 34.2 fF | **0.570 ps** | 1.14 ps |

**金属 4 给出最小延迟**（且保持铝互连时的排序不变）。铜使每一层的电阻都乘以相同的因子 $\tfrac12$ 而每个电容都不变，因此在

$$T_D = \frac{1}{2}R_\square L^2\left(C_{pp} + \frac{C_f}{W}\right)$$

中每个延迟都恰好减半。此外，从金属 1 到金属 4，$R_\square$ 单调减小（或保持不变），$C_{pp}$ 和 $C_f$ 单调减小，$W$ 单调增大（使 $C_f/W$ 减小），因此金属 4 同时具有最小的单位长度电阻（薄膜最厚、最小宽度最宽）和最小的单位长度电容（离衬底最远）。

### 结果

为获得最小延迟必须使用**金属 4**。采用铜后方块电阻减半（金属 1–3 为 $40\ \mathrm{m}\Omega/\square$，金属 4 为 $20\ \mathrm{m}\Omega/\square$），电容保持不变，分布式线 Elmore 延迟变为 **0.570 ps**（金属 4）、1.78 ps（金属 3）、2.52 ps（金属 2）和 5.17 ps（金属 1）：都是铝互连时的一半，排序完全相同。

**常见错误。** 以为电容随金属材料而变化。导线电容取决于几何形状和介质，而与导体的电阻率无关；铜只改变 $R$。

**常见错误。** 认为铜的电阻较低可能会使较低的层更有利。每一层的改善倍数都相同，因此排序保持不变。

**常见错误。** 用 $W/L$ 而不是 $L/W$ 计算方块数，这会使长导线看起来几乎没有电阻。
