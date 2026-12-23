# 详细步骤 - A362

采用耗尽型输入管（$V_{T1} = V_{T2} = -1\ \mathrm{V}$，而非增强型阈值 $V_{TN} = 0.7\ \mathrm{V}$）时，整个器件输入共模范围（ICMR）相比增强型情形整体下移 $1.7\ \mathrm{V}$。先计算全部五个晶体管的饱和电压并写出 ICMR 的两个极限，再将该区间与电源轨 $[0,\, V_{DD}]$ 求交，找出交集缩为一点时的最低 $V_{DD}$；此处起约束作用的是下电源轨 $v_{icm} = 0\ \mathrm{V}$，而不是器件的下限。

### 第 1 步 — 饱和电压

忽略沟道长度调制与体效应，由平方律饱和电流 $I_D = \tfrac{1}{2}K'(W/L)V_{DS}(\mathrm{sat})^2$ 得 $V_{DS}(\mathrm{sat}) = \sqrt{2I_D/[K'(W/L)]}$（对 p 沟道负载管同理得 $V_{SD}(\mathrm{sat})$）。代入 $W/L = 100/1 = 100$、$I_{D5} = 100\ \mu\mathrm{A}$ 及 $I_{D1} = I_{D2} = I_{D3} = I_{D4} = 50\ \mu\mathrm{A}$：

$$
V_{DS5}(\mathrm{sat}) = \sqrt{\frac{2 \times 100\ \mu\mathrm{A}}{110\ \mu\mathrm{A/V^2} \times 100}} = 0.1348\ \mathrm{V} \approx 0.135\ \mathrm{V},
$$

$$
V_{DS1}(\mathrm{sat}) = V_{DS2}(\mathrm{sat}) = \sqrt{\frac{2 \times 50\ \mu\mathrm{A}}{110\ \mu\mathrm{A/V^2} \times 100}} = 0.0953\ \mathrm{V} \approx 0.095\ \mathrm{V},
$$

$$
V_{SD3}(\mathrm{sat}) = V_{SD4}(\mathrm{sat}) = \sqrt{\frac{2 \times 50\ \mu\mathrm{A}}{50\ \mu\mathrm{A/V^2} \times 100}} = 0.1414\ \mathrm{V} \approx 0.141\ \mathrm{V}.
$$

### 第 2 步 — 输入共模范围的极限

**下限（M5 处于饱和边缘）：** M1、M2 饱和且 $V_{T1} = V_{T2} = -1\ \mathrm{V}$ 时，其栅源电压为 $V_{GS1} = V_{T1} + V_{DS1}(\mathrm{sat}) = -1 + 0.0953 = -0.9047\ \mathrm{V}$，因此公共源极电位为 $V_{S1} = v_{icm} - V_{GS1}$。要求 M5 保持饱和即 $V_{DS5} = V_{S1} \ge V_{DS5}(\mathrm{sat})$：

$$
v_{icm} \ge V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat}) = 0.1348 - 1 + 0.0953 = -0.7698\ \mathrm{V} \approx -0.770\ \mathrm{V},
$$

低于地电位：器件允许的 ICMR 延伸到了负电源轨以下。

**上限（M1/M2 与 M3/M4 同时饱和）：** 使 M1（及 M2）漏端夹断需要 $V_{DS1} \ge V_{GS1} - V_{T1}$，即 $V_{D1} \ge v_{icm} - V_{T1}$（因 $V_{T1} = -1\ \mathrm{V}$，漏极须至少比栅极高 $1\ \mathrm{V}$）。使电流源负载 M3（及 M4）保持饱和需要 $V_{SD3} = V_{DD} - V_{D1} \ge V_{SD3}(\mathrm{sat})$，即 $V_{D1} \le V_{DD} - V_{SD3}(\mathrm{sat})$。存在满足条件的漏极电压 $V_{D1}$ 的充要条件为

$$
v_{icm} - V_{T1} \le V_{D1} \le V_{DD} - V_{SD3}(\mathrm{sat}) \implies v_{icm} \le V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1} = V_{DD} - 1.1414\ \mathrm{V} \approx V_{DD} - 1.141\ \mathrm{V}.
$$

### 第 3 步 — 电源轨内的最低电源电压

将器件 ICMR $[-0.770\ \mathrm{V},\, V_{DD} - 1.141\ \mathrm{V}]$ 与电源轨 $[0,\, V_{DD}]$ 求交，得轨内可用范围为

$$
0 \le v_{icm} \le V_{DD} - 1.141\ \mathrm{V},
$$

当上限降到 $0\ \mathrm{V}$ 时，区间宽度缩为零（仅剩唯一共模点）：

$$
V_{DD}(\min) = V_{SD3}(\mathrm{sat}) - V_{T1} = 0.1414 - (-1) = 1.1414\ \mathrm{V} \approx 1.14\ \mathrm{V},
$$

此时唯一的工作点位于 $v_{icm} = 0\ \mathrm{V}$（下电源轨）。若直接令无约束的两个器件极限相等，会得到 $V_{DD} = V_{DS5}(\mathrm{sat}) + V_{DS1}(\mathrm{sat}) + V_{SD3}(\mathrm{sat}) = 0.3716\ \mathrm{V} \approx 0.372\ \mathrm{V}$，但此时共模点位于 $v_{icm} = -0.770\ \mathrm{V}$，处于电源轨之外（且所需的偏置电压 $V_{GS5} = 0.835\ \mathrm{V}$ 与 $V_{SG3} = 0.841\ \mathrm{V}$ 也会超出 $V_{DD}$）。

### 第 4 步 — 工作点检查

在 $V_{DD} = 1.1414\ \mathrm{V}$、$v_{icm} = 0\ \mathrm{V}$ 处：

- $V_{GS1} = -1 + 0.0953 = -0.9047\ \mathrm{V} \approx -0.905\ \mathrm{V}$，因此公共源极位于 $V_{S1} = +0.9047\ \mathrm{V} \approx +0.905\ \mathrm{V}$，得 $V_{DS5} = 0.905\ \mathrm{V} > V_{DS5}(\mathrm{sat}) = 0.135\ \mathrm{V}$（M5 深处饱和区）。
- 漏极位于 $V_{D1} = V_{DD} - V_{SD3}(\mathrm{sat}) = 1.000\ \mathrm{V}$，于是 $V_{DS1} = 1.000 - 0.9047 = 0.0953\ \mathrm{V} = V_{DS1}(\mathrm{sat})$ 且 $V_{SD3} = 0.1414\ \mathrm{V} = V_{SD3}(\mathrm{sat})$，M1–M4 全部恰好处于饱和边缘。
- 两个电流源的栅极偏置也都充裕地落在电源轨内：$V_{G5} = V_{TN} + V_{DS5}(\mathrm{sat}) = 0.7 + 0.135 = 0.835\ \mathrm{V} < V_{DD}$，$V_{G3} = V_{DD} - (|V_{TP}| + V_{SD3}(\mathrm{sat})) = 1.141 - 0.841 = 0.300\ \mathrm{V} > 0$。

因此，大幅负值的阈值电压并不能使最低电源电压低于增强型情形（$V_{DD}(\min) \approx 0.93\ \mathrm{V}$）：它使 ICMR 移到地电位以下，导致上限 $V_{DD} - V_{SD3}(\mathrm{sat}) - |V_{T1}|$ 与下电源轨的交集起约束作用。*（若计入体效应且衬底接地，按常见参数 $\gamma = 0.4\ \mathrm{V}^{1/2}$、$2|\phi_F| = 0.7\ \mathrm{V}$ 计算，正的源极电压 $V_{S1} \approx 0.76\ \mathrm{V}$ 会使 $V_{T1}$ 升至 $\approx -0.85\ \mathrm{V}$，$V_{DD}(\min)$ 降至 $\approx 0.99$–$1.00\ \mathrm{V}$。）*
