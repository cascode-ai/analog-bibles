# 详细步骤 - R460

**思路。** 在单位增益反馈下，$V_{out} \approx V_{in}$，运放的两个输入端都位于 $V_{in}$，因此 $V_{in}$ 既是 PMOS 对管的输入共模电平（common-mode level），**又**是输出电压。用 $V_{in}$ 写出每个晶体管的饱和条件，并保留最严格的条件：尾电流管（tail transistor）$M_7$（计入 $M_1$/$M_2$ 的体效应）决定上限，输出器件 $M_5$ 决定下限。

### 第 1 步 — 单位增益反馈下的电路

很大的环路增益（loop gain）使差分输入几乎为零，因此

$$V_{G1} = V_{G2} = V_{out} \approx V_{in}.$$

把 $M_1$–$M_2$ 的源极公共节点记为 P。在 $\lambda = 0$ 且两栅极等电位下，$M_1$ 与 $M_2$ 平分 1 mA 尾电流（各 $0.5\ \mathrm{mA}$），故 $V_X = V_{GS3} = 0.95\ \mathrm{V}$；又因为 $M_6$ 提供 $1\ \mathrm{mA}$ 且环路迫使 $M_5$ 吸收 $1\ \mathrm{mA}$，所以 $V_Y = V_{GS5} = 0.95\ \mathrm{V}$ 也成立。其余偏置过驱动电压为：$1\ \mathrm{mA}$ 下 $|V_{ov7}| = 0.4\ \mathrm{V}$，$0.5\ \mathrm{mA}$ 下 $|V_{ov1}| = \sqrt{2(0.5\ \mathrm{mA})/(38.4\ \mu\mathrm{A/V^2}\times 206)} = 0.3556\ \mathrm{V} \approx 0.356\ \mathrm{V}$，$1\ \mathrm{mA}$ 下 $V_{ov5} = 0.25\ \mathrm{V}$。由于所有 NMOS 管的源极均接地（$V_{SB3} = V_{SB4} = V_{SB5} = 0$），且 $M_6$、$M_7$ 的源极与 n 阱均接 $V_{DD}$（$V_{SB6} = V_{SB7} = 0$），只有 $M_1$ 和 $M_2$ 存在体效应。

### 第 2 步 — 上限：尾电流管 $M_7$

$M_7$ 的源极接 $V_{DD}$，漏极接 P，它保持饱和的条件为

$$V_P \le V_{DD} - |V_{ov7}| = 3\ \mathrm{V} - 0.4\ \mathrm{V} = 2.6\ \mathrm{V}.$$

P 比输入栅极高一个源栅电压，

$$V_P = V_{in} + |V_{GS1}| = V_{in} + |V_{TH1}| + |V_{ov1}| ,$$

因此 P 随 $V_{in}$ 一起升高，在 $V_P = 2.6$ V 时达到极限。

### 第 3 步 — 上限处 $M_1$ 的体效应

$M_1$ 的 n 阱接 $V_{DD}$，源极位于 $V_P$，因此 $|V_{SB1}| = V_{DD} - V_P$；在极限处

$$|V_{SB1}| = 3\ \mathrm{V} - 2.6\ \mathrm{V} = 0.4\ \mathrm{V},$$

$$
\begin{aligned}
|V_{TH1}| &= |V_{TH0}| + \gamma\left(\sqrt{2|\phi_F| + |V_{SB1}|} - \sqrt{2|\phi_F|}\right)\\
&= 0.8 + 0.4\left(\sqrt{0.8 + 0.4} - \sqrt{0.8}\right)\ \mathrm{V}\\
&= 0.8 + 0.4\,(1.0954 - 0.8944)\ \mathrm{V}\\
&= 0.8 + 0.4\times0.2010\ \mathrm{V} = 0.880\ \mathrm{V}.
\end{aligned}
$$

过驱动电压由电流和尺寸确定，因此

$$|V_{GS1}| = |V_{TH1}| + |V_{ov1}| = 0.880\ \mathrm{V} + 0.356\ \mathrm{V} = 1.236\ \mathrm{V}.$$

### 第 4 步 — 最大输入电压

$$
\begin{aligned}
V_{in} + |V_{GS1}| &\le 2.6\ \mathrm{V}\\
V_{in} &\le 2.6\ \mathrm{V} - 1.236\ \mathrm{V} = 1.364\ \mathrm{V}.
\end{aligned}
$$

若不计体效应（$|V_{TH1}| = 0.8$ V，$|V_{GS1}| = 1.156$ V），极限将为 $2.6 - 1.156 = 1.444$ V，因此体效应使上限损失约 80 mV。

$M_6$ 与 $M_7$ 共用栅极 $V_b$、源极（$V_{DD}$）及 n 阱（$V_{DD}$），因此 $V_{GS6} = V_{GS7}$、$V_{TH6} = V_{TH7}$，从而 $|V_{ov6}| = |V_{ov7}| = 0.4\ \mathrm{V}$。故 $M_6$ 在 $V_{out} \le 3\ \mathrm{V} - 0.4\ \mathrm{V} = 2.6\ \mathrm{V}$ 时保持饱和，在 $V_{out} = 1.36\ \mathrm{V}$ 处不起限制作用。

### 第 5 步 — 下限：输出器件 $M_5$

由于 $V_{out} = V_{in}$，且 $M_5$ 的源极接地，

$$V_{in} = V_{out} \ge V_{ov5} = 0.25\ \mathrm{V}.$$

### 第 6 步 — 在低端检查其他器件

- **输入对管 $M_1$、$M_2$。** 漏极位于 $V_{X,Y} = 0.95\ \mathrm{V}$，栅极位于 $V_{in}$，因此 PMOS 饱和（$V_{SD1,2} \ge |V_{ov1,2}|$）要求
$$0.95\ \mathrm{V} \le V_{in} + |V_{TH1}| .$$
在 $V_{in} = 0.25\ \mathrm{V}$ 处，自洽求解 $V_P = V_{in} + |V_{TH1}(V_P)| + 0.356\ \mathrm{V}$ 得到 $V_P \approx 1.637\ \mathrm{V}$、$|V_{SB1}| \approx 1.363\ \mathrm{V}$、$|V_{TH1}| \approx 1.031\ \mathrm{V}$，于是 $V_{in} + |V_{TH1}| \approx 1.281\ \mathrm{V} > 0.95\ \mathrm{V}$（有 $0.33\ \mathrm{V}$ 的饱和裕量）。若直接求 $M_1$/$M_2$ 精确的饱和边界，令 $V_{SD1,2} = |V_{ov1}|$，即 $V_P = V_{X,Y} + |V_{ov1}| = 0.95\ \mathrm{V} + 0.356\ \mathrm{V} = 1.306\ \mathrm{V}$，此时 $|V_{SB1}| = 3\ \mathrm{V} - 1.306\ \mathrm{V} = 1.694\ \mathrm{V}$，$|V_{TH1}| = 0.8 + 0.4(\sqrt{0.8 + 1.694} - \sqrt{0.8}) = 1.074\ \mathrm{V}$，得 $V_{in} \ge 0.95\ \mathrm{V} - 1.074\ \mathrm{V} = -0.124\ \mathrm{V}$（约 $-0.12\ \mathrm{V}$）。即便忽略体效应，也有 $V_{in} \ge 0.95\ \mathrm{V} - 0.8\ \mathrm{V} = 0.15\ \mathrm{V} < 0.25\ \mathrm{V}$。因此，驱动 NMOS 电流镜（current mirror）的 PMOS 输入对管在 $V_{in} = 0.25\ \mathrm{V}$ 处稳居饱和区。
- **$M_3$** 是二极管连接（diode-connected）的（$V_{DS3} = V_{GS3} = 0.95\ \mathrm{V} > V_{ov3} = 0.25\ \mathrm{V}$）；**$M_4$** 的 $V_{DS4} = V_Y = 0.95\ \mathrm{V} = V_{GS4} > 0.25\ \mathrm{V}$，两者均处于饱和区。
- **$M_7$ 与 $M_6$** 在低端均有充裕的电压余度（headroom）（$V_P \approx 1.64\ \mathrm{V}$、$V_{out} = 0.25\ \mathrm{V}$，均远低于 $2.6\ \mathrm{V}$）。

| 极限 | 决定因素 | 条件 | 数值 |
|---|---|---|---|
| 下限 | $M_5$（输出器件） | $V_{out} = V_{in} \ge V_{ov5}$ | $0.25\ \mathrm{V}$ |
| 上限 | $M_7$（尾电流管） | $V_{in} + \lvert V_{GS1}\rvert \le V_{DD} - \lvert V_{ov7}\rvert$ | $1.36\ \mathrm{V}$ |
| （不起限制作用） | $M_1$/$M_2$ | $V_{in} \ge V_{X,Y} - \lvert V_{TH1}\rvert$ | $-0.12\ \mathrm{V}$（不计体效应为 $+0.15\ \mathrm{V}$） |
| （不起限制作用） | $M_6$ | $V_{out} \le V_{DD} - \lvert V_{ov6}\rvert$ | $2.6\ \mathrm{V}$ |

### 结果

$$0.25\ \mathrm{V} \lesssim V_{in} \lesssim 1.36\ \mathrm{V}.$$

下限来自输出晶体管 $M_5$（$V_{out} = V_{in} \ge V_{ov5}$）。上限来自尾电流管 $M_7$（$V_{in} + |V_{GS1}| \le V_{DD} - |V_{ov7}|$，其中计入体效应后 $|V_{GS1}| = 1.236\ \mathrm{V}$）。若不计体效应，上限约为 $1.44\ \mathrm{V}$。

**常见错误。** 把它当作开环的输入共模范围（input common-mode range），忘记了 $V_{out} = V_{in}$。这样输出级就根本不会出现在分析中，下限会算成接近地电位（计入体效应为 $-0.12\ \mathrm{V}$，不计体效应为 $+0.15\ \mathrm{V}$），而不是 $0.25\ \mathrm{V}$。

**常见错误。** 用完整的栅源电压写 $M_7$ 的条件，即 $V_P \le V_{DD} - |V_{GS7}|$。它的**漏极**（P）只需比源极低一个过驱动电压（0.4 V）。

**常见错误。** 忽略 $M_1$/$M_2$ 的体效应：在上限附近，$|V_{TH1}|$ 升至 0.88 V，使上限降低约 80 mV。
