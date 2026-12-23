# 详细步骤 - A360

先用 MOSFET 的饱和电压和输入管阈值写出器件约束下的输入共模范围（ICMR）上下限，将该区间与电源轨范围 $[0, V_{DD}]$ 求交，再找出交集缩为一点时的最低电源电压。

### 第 1 步 — 饱和电压

按题意忽略沟道长度调制与体效应（$\lambda = 0$、$\gamma = 0$），NMOS 饱和区平方律电流为 $I_D = \frac{1}{2}K'_N(W/L)[V_{DS}(\mathrm{sat})]^2$，PMOS 为 $I_D = \frac{1}{2}K'_P(W/L)[V_{SD}(\mathrm{sat})]^2$，其中 $V_{DS}(\mathrm{sat}) = V_{GS} - V_{TN}$、$V_{SD}(\mathrm{sat}) = V_{SG} - |V_{TP}|$（教材中也常记作 $V_{ON}$）。由此得：

$$
V_{DS}(\mathrm{sat}) = \sqrt{\frac{2I_D}{K'(W/L)}}.
$$

五只晶体管的宽长比均为 $W/L = 100\ \mu\mathrm{m}/1\ \mu\mathrm{m} = 100$。由电路对称性，$I_{D5} = 100\ \mu\mathrm{A}$，$I_{D1} = I_{D2} = I_{D3} = I_{D4} = 50\ \mu\mathrm{A}$，代入得：

$$
V_{DS5}(\mathrm{sat}) = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(100)}} = 0.1348\ \mathrm{V} \approx 0.135\ \mathrm{V},
$$
$$
V_{DS1}(\mathrm{sat}) = V_{DS2}(\mathrm{sat}) = \sqrt{\frac{2(50\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(100)}} = 0.0953\ \mathrm{V} \approx 0.095\ \mathrm{V},
$$
$$
V_{SD3}(\mathrm{sat}) = V_{SD4}(\mathrm{sat}) = \sqrt{\frac{2(50\ \mu\mathrm{A})}{(50\ \mu\mathrm{A/V^2})(100)}} = 0.1414\ \mathrm{V} \approx 0.141\ \mathrm{V}.
$$

### 第 2 步 — 输入共模范围的极限

在共模激励下左右两支路完全对称（$V_{G1} = V_{G2} = v_{icm}$，$V_{S1} = V_{S2} = V_{D5}$，$V_{D1} = V_{D2} = V_{D3} = V_{D4}$），因此只要 M1、M3 和 M5 同时饱和，M2 和 M4 也必然饱和。

- **下限**：M5 饱和要求 $V_{DS5} = V_{S1} \ge V_{DS5}(\mathrm{sat})$，而输入栅极比公共源极高一个 $V_{GS1} = V_{T1} + V_{DS1}(\mathrm{sat})$（$V_{T1} = V_{TN} = 0.7\ \mathrm{V}$）：

$$
v_{icm} \ge V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat}) = 0.1348 + 0.7 + 0.0953 = 0.9302\ \mathrm{V} \approx 0.930\ \mathrm{V}.
$$

- **上限**：M3、M4 为电流源负载，M1/M2 的漏极电位为 $V_{D1} = V_{DD} - V_{SD3}$。M3 饱和要求 $V_{SD3} \ge V_{SD3}(\mathrm{sat})$，即 $V_{D1} \le V_{DD} - V_{SD3}(\mathrm{sat})$；M1 饱和要求 $V_{DS1} = V_{D1} - V_{S1} \ge V_{GS1} - V_{T1}$，等价于 $V_{D1} \ge v_{icm} - V_{T1}$。存在可行漏极电位的充要条件为 $v_{icm} - V_{T1} \le V_{DD} - V_{SD3}(\mathrm{sat})$，即：

$$
v_{icm} \le V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1} = V_{DD} - 0.1414 + 0.7 = V_{DD} + 0.5586\ \mathrm{V} \approx V_{DD} + 0.559\ \mathrm{V}.
$$

由于该器件上限总是高于 $V_{DD}$，在电源轨 $[0, V_{DD}]$ 内截断后，可用范围的上端就是电源轨 $V_{DD}$ 本身。

### 第 3 步 — 最低电源电压与自洽检验

将器件极限与 $[0, V_{DD}]$ 求交，得到电源轨内的可用 ICMR：

$$
0.930\ \mathrm{V} \le v_{icm} \le V_{DD}.
$$

当交集缩为一点（ICMR 为零，此时 $v_{icm} = V_{DD}$）时，最低电源电压为：

$$
V_{DD}(\min) = 0.9302\ \mathrm{V} \approx 0.93\ \mathrm{V}.
$$

**$V_{DD} = v_{icm} = 0.9302\ \mathrm{V}$ 处的工作点检验**：公共源极电位为 $V_{S1} = V_{D5} = 0.1348\ \mathrm{V} = V_{DS5}(\mathrm{sat})$（M5 处于饱和区边界）；输出漏极 $V_{D1} = V_{D2}$ 的饱和允许窗口为 $[v_{icm} - V_{T1},\, V_{DD} - V_{SD3}(\mathrm{sat})] = [0.230\ \mathrm{V},\, 0.789\ \mathrm{V}]$，留有充足裕度；同时所需栅偏置 $V_{G5} = V_{TN} + V_{DS5}(\mathrm{sat}) = 0.835\ \mathrm{V}$ 与 $V_{G3} = V_{DD} - (|V_{TP}| + V_{SD3}(\mathrm{sat})) = 0.089\ \mathrm{V}$ 也均位于 $[0, V_{DD}]$ 之内。

**为何不能直接令两个器件极限相等**：若令 $V_{DD} - V_{SD3}(\mathrm{sat}) + V_{T1} = V_{DS5}(\mathrm{sat}) + V_{T1} + V_{DS1}(\mathrm{sat})$，仅得到三个饱和电压的叠压之和 $V_{DD} = V_{SD3}(\mathrm{sat}) + V_{DS1}(\mathrm{sat}) + V_{DS5}(\mathrm{sat}) = 0.1414 + 0.0953 + 0.1348 = 0.3716\ \mathrm{V} \approx 0.372\ \mathrm{V}$。但在 $V_{DD} = 0.372\ \mathrm{V}$ 时，那个唯一的共模点仍在 $v_{icm} = 0.930\ \mathrm{V}$，远高于电源轨 $[0, V_{DD}]$，因此该条件对轨内 ICMR 并不充分。对于增强型输入管，决定 $V_{DD}(\min)$ 的是下限（约为 $V_T + 2V_{ON}$）。

（关于体效应的附注：若计入体效应、衬底接地并采用教材典型参数 $\gamma_N = 0.4\ \mathrm{V}^{1/2}$、$2\phi_F = 0.7\ \mathrm{V}$，则 $V_{SB1} = V_{DS5}(\mathrm{sat}) = 0.1348\ \mathrm{V}$ 使 $V_{T1}$ 升至 $0.7 + 0.4(\sqrt{0.7 + 0.1348} - \sqrt{0.7}) = 0.731\ \mathrm{V} \approx 0.73\ \mathrm{V}$，最低电源电压升至 $0.961\ \mathrm{V} \approx 0.96\ \mathrm{V}$。）
