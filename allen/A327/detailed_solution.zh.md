# 详细步骤 - A327

在 [图 1] 的原电流反馈电压放大器中，$R_1$ 将输入电压 $v_{in}$ 转换为信号电流 $v_{in}/R_1$，注入电流放大器 M1–M4 的低阻输入节点。若用短路输出电流为 $i_o = g_m v_{id}$ 且 $g_m = 1/R_1$ 的差分跨导器替代 $R_1$，即可保持相同的电压-电流转换关系，同时获得高阻抗差分输入。下面依次确认目标跨导与闭环增益、推导电流镜负载差分对的输出电流、确定各新增器件尺寸，并检验其输出电阻及与 $-1.7\ \mathrm{V}$ 输入节点的直流相容性。

### 第 1 步 — 所需跨导与闭环增益

为匹配原输入电阻 $R_1 = 3.2\ \mathrm{k\Omega}$ 的等效跨导 $1/R_1$，所需差分跨导为

$$
g_m = \frac{1}{R_1} = \frac{1}{3.2\ \mathrm{k\Omega}} = 312.5\ \mu\mathrm{S}.
$$

记电流放大器 M1–M4 的电流增益为 $A_o = 0.1$，输入电阻为 $r_i = 451\ \Omega$。假设共源共栅电流源负载（M5/M7 与 M6/M8）为理想电流源、源极跟随器 M12 为单位增益缓冲（$v_{out} \approx v_B$，节点 B 为 M4/M6 公共漏极及 M12 栅极），对节点 B 列 KCL 可得反馈电阻 $R_2$ 中的电流 $i_{R2} = i_{d4} = A_o i_{in}$，其中 $i_{in}$ 为经 $R_3$ 流入电流放大器的小信号电流。在求和节点 A（跨导器输出端、$R_2$ 与 $R_3$ 的连接点），当 $r_{out} \gg r_i$ 时列 KCL 有

$$
i_o = i_{in} + i_{R2} = (1 + A_o)i_{in} \implies i_{in} = \frac{i_o}{1 + A_o}, \qquad i_{R2} = \frac{A_o}{1 + A_o} i_o.
$$

由于 $v_A = i_{in} r_i$，输出电压为 $v_{out} \approx v_B = v_A - i_{R2} R_2 = i_{in}(r_i - A_o R_2)$。因为 $r_i = 451\ \Omega \ll A_o R_2 = 35.2\ \mathrm{k\Omega}$，代入 $i_o = g_m v_{id}$ 得理想化闭环增益：

$$
A_v \approx -g_m R_2 \frac{A_o}{1 + A_o} = -(312.5\ \mu\mathrm{S})(352\ \mathrm{k\Omega})\frac{0.1}{1.1} = -10,
$$

符号由信号加在差分对的哪个输入端决定。此时放大器由原来的 $3.2\ \mathrm{k\Omega}$ 电阻输入转变为高阻差分输入。

### 第 2 步 — 电流镜负载差分对的输出电流

由于 [图 1] 已将原电路器件编号为 M1–M14，这里将新增差分放大器的晶体管编号为 **M15–M19**：

- **M15、M16**：p 沟道源极耦合输入对（source-coupled pair），尾电流为 $I_{SS}$（$v_{id} = 0$ 时每管流过 $I_D = I_{SS}/2$）。
- **M17、M18**：1:1 n 沟道电流镜负载，其中 M17 在 M15 一侧作二极管连接，M18 在 M16 一侧作输出管。
- **M19**：接在 $V_{DD} = +3\ \mathrm{V}$ 侧的 p 沟道尾电流源，提供 $I_{SS}$。

将 M16 与 M18 的公共漏极直接接到节点 A（电流放大器 M1–M4 的输入节点）。施加小信号差分输入 $v_{id} = v_{G15} - v_{G16}$ 时，匹配的 p 沟道输入对产生漏极电流增量 $i_{d15} = -g_{m15}v_{id}/2$ 和 $i_{d16} = +g_{m16}v_{id}/2$（$g_{m15} = g_{m16}$）。1:1 电流镜 M17–M18 将 $i_{d15}$ 复制到 M18（$i_{d18} = i_{d15} = -g_{m15}v_{id}/2$），因此注入节点 A 的净小信号电流为 $i_{d16} - i_{d18}$，两半同向相加：

$$
i_o = i_{d16} - i_{d18} = \frac{g_{m15}}{2}v_{id} - \left(-\frac{g_{m15}}{2}v_{id}\right) = g_{m15}v_{id},
$$

其中单个输入管在饱和区（平方律模型，计算 $g_m$ 时忽略沟道长度调制）的跨导为

$$
g_m = g_{m15} = \sqrt{2K'_P\left(\frac{W}{L}\right)_{15}\left(\frac{I_{SS}}{2}\right)} = \sqrt{K'_P\left(\frac{W}{L}\right)_{15} I_{SS}}.
$$

由此可见，$v_{G15}$ 为反相输入端（$v_{out}/v_{G15} \approx -10$），$v_{G16}$ 为同相输入端（$v_{out}/v_{G16} \approx +10$）。由于电流放大器输入电阻（$r_i = 451\ \Omega$）远小于差分级的输出电阻（第 4 步），跨导器输出端在小信号下近似短路。

### 第 3 步 — 偏置电流与器件尺寸

由 $g_m = \sqrt{K'_P (W/L)_{15} I_{SS}}$ 及 $K'_P = 50\ \mu\mathrm{A/V^2}$，求得 $(W/L)I_{SS}$ 乘积：

$$
\left(\frac{W}{L}\right)_{15} I_{SS} = \frac{g_m^2}{K'_P} = \frac{(312.5\ \mu\mathrm{S})^2}{50\ \mu\mathrm{A/V^2}} = 1.953\ \mathrm{mA}.
$$

选定尾偏置电流 $I_{SS} = 100\ \mu\mathrm{A}$（两输入支路各 $I_D = 50\ \mu\mathrm{A}$），得 $(W/L)_{15} = (W/L)_{16} = 1.953\ \mathrm{mA}/(100\ \mu\mathrm{A}) = 19.53 \approx 20$，取 $W_{15} = W_{16} = 20\ \mu\mathrm{m}$、$L = 1\ \mu\mathrm{m}$。此时实际跨导为

$$
g_{m15} = \sqrt{(50\ \mu\mathrm{A/V^2})(20)(100\ \mu\mathrm{A})} = 316.2\ \mu\mathrm{S},
$$

与 $312.5\ \mu\mathrm{S}$ 目标值相差仅 $+1.2\%$。

其余器件尺寸（均取 $L = 1\ \mu\mathrm{m}$）：
- **电流镜负载 M17、M18**：取 $W_{17}/L_{17} = W_{18}/L_{18} = 5\ \mu\mathrm{m}/1\ \mu\mathrm{m}$（尺寸紧凑，同时在 $50\ \mu\mathrm{A}$ 下过驱动电压适中）。
- **尾电流源 M19**：取 $W_{19}/L_{19} = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$，流过 $I_{SS} = 100\ \mu\mathrm{A}$（使 $V_{ov19} < 0.5\ \mathrm{V}$，且与 [图 1] 中 $100\ \mu\mathrm{A}$ 支路的 p 沟道偏置管尺寸一致）。

| 器件 | 作用 | $W/L$（$\mu\mathrm{m}/\mu\mathrm{m}$） | 偏置电流 |
|---|---|---|---|
| M15、M16 | p 沟道输入对 | 20/1 | 各 $50\ \mu\mathrm{A}$ |
| M17、M18 | n 沟道电流镜负载 | 5/1 | 各 $50\ \mu\mathrm{A}$ |
| M19 | p 沟道尾电流源 | 20/1 | $100\ \mu\mathrm{A}$ |

*（替代拓扑说明：若改用 n 沟道输入对，则需要 $(W/L)I_{SS} = g_m^2/K'_N = (312.5\ \mu\mathrm{S})^2/(110\ \mu\mathrm{A/V^2}) = 0.888\ \mathrm{mA}$，例如 $I_{SS} = 100\ \mu\mathrm{A}$ 时取 $W/L = 9\ \mu\mathrm{m}/1\ \mu\mathrm{m}$ 得 $g_m = 314.6\ \mu\mathrm{S}$；但如第 4 步所示，其输入共模电平须保持在 $-1.0\ \mathrm{V}$ 以下，而 p 沟道输入对可让输入在 $0\ \mathrm{V}$ 附近工作。）*

### 第 4 步 — 输出电阻与直流相容性

**输出电阻与有限阻抗增益校核。** 在 $I_D = 50\ \mu\mathrm{A}$ 下，按 $r_{ds} = 1/(\lambda I_D)$ 计算跨导器输出电阻 $r_{out} = r_{ds16}\|r_{ds18}$：

$$
r_{out} = \frac{1}{(\lambda_N + \lambda_P)(50\ \mu\mathrm{A})} = \frac{1}{(0.04 + 0.05)\ \mathrm{V^{-1}}\cdot(50\ \mu\mathrm{A})} = 222\ \mathrm{k\Omega} \gg r_i = 451\ \Omega,
$$

故超过 $99.8\%$ 的 $i_o$ 流入求和节点而非经 $r_{out}$ 分流。将有限 $r_i$ 与 $r_{out}$ 代入精确节点方程，得

$$
A_v = g_m \frac{r_{out}(r_i - A_o R_2)}{(1 + A_o)r_{out} + r_i} = -9.85 \quad (g_m = 312.5\ \mu\mathrm{S}), \qquad -9.97 \quad (g_m = 316.2\ \mu\mathrm{S}),
$$

验证了理想化设计增益 $-10$ 的有效性。

**静态直流平衡与饱和区检验。** $v_{id} = 0$ 时，M16 注入 $50\ \mu\mathrm{A}$、M18 吸收 $50\ \mu\mathrm{A}$，向节点 A 注入的净静态直流电流标称为零（不破坏 M1–M4 的原偏置；沟道长度调制引起的失配不足 $1\ \mu\mathrm{A}$）。利用平方律 $V_{ov} = \sqrt{2I_D/[K'(W/L)]}$ 及 $|V_T| = 0.7\ \mathrm{V}$、电源 $\pm 3\ \mathrm{V}$ 逐一校核：

- **M17、M18（n 沟道电流镜，5/1，$50\ \mu\mathrm{A}$）**：$V_{ov} = \sqrt{2(50\ \mu\mathrm{A})/[(110\ \mu\mathrm{A/V^2})(5)]} = 0.43\ \mathrm{V}$，$V_{GS} = 1.13\ \mathrm{V}$。于是 $V_{D17} = -3\ \mathrm{V} + 1.13\ \mathrm{V} = -1.87\ \mathrm{V}$，而 M18 漏极接在电流放大器输入节点（$-1.7\ \mathrm{V}$），故 $V_{DS18} = -1.7\ \mathrm{V} - (-3\ \mathrm{V}) = 1.30\ \mathrm{V} > V_{ov} = 0.43\ \mathrm{V}$，处于饱和区。
- **M15、M16（p 沟道输入对，20/1，$50\ \mu\mathrm{A}$）**：$V_{ov} = \sqrt{2(50\ \mu\mathrm{A})/[(50\ \mu\mathrm{A/V^2})(20)]} = 0.32\ \mathrm{V}$，$V_{SG} = 1.02\ \mathrm{V}$。输入在 $0\ \mathrm{V}$ 附近时公共源极电位 $V_S \approx +1.02\ \mathrm{V}$，故 $V_{SD15} \approx 2.89\ \mathrm{V}$、$V_{SD16} \approx 2.72\ \mathrm{V}$，均远大于 $V_{ov} = 0.32\ \mathrm{V}$，处于饱和区。
- **M19（p 沟道尾电流源，20/1，$100\ \mu\mathrm{A}$）**：$V_{ov} = \sqrt{2(100\ \mu\mathrm{A})/[(50\ \mu\mathrm{A/V^2})(20)]} = 0.45\ \mathrm{V}$。当 $V_S \approx +1.02\ \mathrm{V}$ 时，$V_{SD19} \approx 3\ \mathrm{V} - 1.02\ \mathrm{V} = 1.98\ \mathrm{V} > 0.45\ \mathrm{V}$，处于饱和区且裕度充足。
- **输入共模范围（ICMR）**：保证 M16 饱和要求 $V_{IN,\mathrm{cm}} \ge V_{D16} - |V_{TP}| = -1.7\ \mathrm{V} - 0.7\ \mathrm{V} = -2.4\ \mathrm{V}$；保证 M19 饱和要求 $V_{IN,\mathrm{cm}} \le V_{DD} - V_{ov19} - V_{SG15} = 3.0 - 0.45 - 1.02 \approx +1.54\ \mathrm{V}$，完全覆盖 $0\ \mathrm{V}$。相比之下，若采用 n 沟道输入对（其输出侧漏极同样位于 $-1.7\ \mathrm{V}$），饱和条件要求 $V_{IN,\mathrm{cm}} \le V_D + V_{TN} = -1.7\ \mathrm{V} + 0.7\ \mathrm{V} = -1.0\ \mathrm{V}$。
