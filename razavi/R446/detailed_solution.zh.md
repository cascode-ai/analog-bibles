# 详细步骤 - R446

**思路。** 选择取决于误差放大器输出 $V_E$ 必须提供的直流电平：它驱动 NMOS 电流源 $M_3$/$M_4$ 的栅极，因此必须比地高约一个 NMOS 栅源电压。针对两种输入器件类型，分别把这一目标电平与以有源电流镜为负载的差分对的自然（平衡）输出电平和输出余度相比较，再检查输入共模范围（input common-mode range），最后用 Level-1 SPICE 仿真加以验证。

### 第 1 步 — 共模反馈环路以及 $V_E$ 必须提供的电平

在 [图 1] 中，$V_{out,CM}$ 接误差放大器的同相输入端（`+`），$V_{REF}$ 接反相输入端（`-`）。若 $V_{out,CM}$ 升高到 $V_{REF}$ 以上，$V_E$ 随之升高，$M_3$/$M_4$ 吸收更多电流，从而把 $V_{out1}$/$V_{out2}$ 拉回：这正是所需的负反馈。平衡时 $M_3$ 和 $M_4$ 必须流过其偏置电流，因此

$$V_E = V_{GS3} = V_{TH,N} + V_{OD3}.$$

取典型的 $3\ \mathrm{V}$ CMOS 参数（$V_{TH,N} \approx 0.7\ \mathrm{V}$，$|V_{TH,P}| \approx 0.8\ \mathrm{V}$，$V_{OD3} \approx 0.2\text{–}0.3\ \mathrm{V}$）：

$$V_E \approx 0.7\ \mathrm{V} + 0.3\ \mathrm{V} = 1.0\ \mathrm{V},$$

它离地比离 $V_{DD} = 3\ \mathrm{V}$ 近得多。由于该折叠式共源共栅放大器的输出节点上方叠接两只 PMOS 管、下方叠接两只 NMOS 管，为获得最大的对称输出摆幅，标称输出共模电平通常选在电源中点附近，故假设采用常规取值 $V_{REF} \approx V_{DD}/2 = 1.5\ \mathrm{V}$。

### 第 2 步 — 以电流镜为负载的差分对的自然输出电平

给这个五管误差放大器的器件命名：输入对管 $M_A$（二极管一侧）和 $M_B$（输出一侧），尾电流源 $M_T$，有源电流镜负载 $M_C$（二极管连接）和 $M_D$（输出一侧）。当差分输入为零（$V_{out,CM} = V_{REF}$）且对管完全匹配（$M_A = M_B$、$M_C = M_D$）时，只要输出电压等于二极管节点电压，$M_A$/$M_B$ 与 $M_C$/$M_D$ 就同时具有相同的 $V_{GS}$ 和相同的 $V_{DS}$，因此即使考虑沟道长度调制（channel-length modulation），两条支路的电流也精确相等：

$$V_{out}\Big|_{\mathrm{balanced}} = V_{\mathrm{diode}}.$$

要迫使 $V_E$ 偏离 $V_{\mathrm{diode}}$，两条支路的电流就必须不相等，即产生**系统输入失调（systematic input offset）**

$$V_{os} = V_{out,CM} - V_{REF} \approx \frac{V_E - V_{\mathrm{diode}}}{A_v},$$

其中 $A_v > 0$ 为误差放大器的低频差模增益。在共模反馈环路中，这一失调会直接表现为静态共模误差 $V_{out,CM} - V_{REF}$。

### 第 3 步 — 方案 1：PMOS 输入对管加 NMOS 电流镜

NMOS 电流镜 $M_C$/$M_D$ 的源极接地，因此

$$V_{out}\Big|_{\mathrm{balanced}} = V_{GS,C} = V_{TH,N} + V_{OD,C} \approx 0.9\text{–}1.0\ \mathrm{V},$$

正好与 $V_E$ 需要提供的电平相匹配。若 $M_C$（及 $M_D$）是 $M_3$/$M_4$ 按比例缩放的复制品（电流密度与沟道长度相同），则在一阶近似下 $V_{GS,C} \approx V_{GS3}$（仅差由 $V_{DS,C} = V_{GS,C}$ 与 NMOS 共源共栅管下方 $V_{DS3}$ 之间的微小漏源电压差引起的沟道长度调制微扰）。因此环路稳定时误差放大器几乎处于平衡状态，系统失调可忽略，且 $V_{out,CM} \approx V_{REF}$。

<!-- diagram: diagram-01.cir -->

这里 $V_{out,CM}$ 驱动二极管一侧的 PMOS 管 $M_A$，$V_{REF}$ 驱动输出一侧的 PMOS 管 $M_B$，从而得到从 $V_{out,CM}$ 到 $V_E$ 所需的同相极性：$V_{out,CM}$ 升高时，$M_A$ 的电流减小，镜像到 $M_D$ 的电流也随之减小，而 $M_B$ 分得更多的尾电流并向节点 $V_E$ 注入更多电流，因此 $V_E$ 升高。

**输出范围。** $M_D$ 保持饱和的下限为 $V_E \ge V_{OD,D} \approx 0.2\text{–}0.3\ \mathrm{V}$；$M_B$ 保持饱和（saturation region）的上限为

$$V_E \le V_{REF} + |V_{TH,P}| \approx 1.5\ \mathrm{V} + 0.8\ \mathrm{V} = 2.3\ \mathrm{V}.$$

可见 $V_E \approx 1.0\ \mathrm{V}$ 稳稳落在线性输出范围内部，下方余度约 $0.7\ \mathrm{V}$，上方余度约 $1.3\ \mathrm{V}$。

### 第 4 步 — 方案 2：NMOS 输入对管加 PMOS 电流镜

为获得从 $V_{out,CM}$ 到 $V_E$ 的同相极性，同样由 $V_{out,CM}$ 驱动二极管一侧的 NMOS 管 $M_A$，由 $V_{REF}$ 驱动输出一侧的 NMOS 管 $M_B$。由于 PMOS 电流镜 $M_C$/$M_D$ 的源极接 $V_{DD}$，

$$V_{out}\Big|_{\mathrm{balanced}} = V_{DD} - |V_{GS,C}| = V_{DD} - |V_{TH,P}| - |V_{OD,C}| \approx 3 - (0.8 + 0.2\text{–}0.3) = 1.9\text{–}2.0\ \mathrm{V},$$

比所需的 $V_E \approx 1.0\ \mathrm{V}$ **高出**约 $1\ \mathrm{V}$。由此带来两个问题：

1. **系统失调。** 简单五管放大器的电压增益不高（通常 $A_v \approx 30\text{–}60$），要把输出拉低约 $0.9\text{–}1.0\ \mathrm{V}$，需要量级为 $-15$ 至 $-30\ \mathrm{mV}$ 的系统输入误差 $V_{out,CM} - V_{REF} \approx (V_E - V_{\mathrm{diode}})/A_v$，因此 $V_{out,CM}$ 会稳定在明显低于 $V_{REF}$ 的位置。
2. **$M_B$ 的电压余度（headroom）紧张。** 输出侧 NMOS 管 $M_B$ 的栅极在 $V_{REF} \approx 1.5\ \mathrm{V}$，漏极在 $V_E$，只有满足下式时它才能保持饱和：
$$V_E \ge V_{REF} - V_{TH,N} \approx 1.5\ \mathrm{V} - 0.7\ \mathrm{V} = 0.8\ \mathrm{V}.$$
当 $V_E \approx 1.0\ \mathrm{V}$ 时仅剩约 $0.2\ \mathrm{V}$ 的裕量；$V_{REF}$ 稍高、$V_{TH,N}$ 偏低或 $V_{GS3}$ 偏小，都会把 $M_B$ 推入线性区，导致误差放大器增益和共模反馈环路增益崩溃。

NMOS 方案仍可通过其他手段工作——例如在放大器与 $M_3$/$M_4$ 之间加入电平移位器（level shifter）——但作为单级实现，它是较差且对工艺敏感的选择。

### 第 5 步 — 输入共模范围与 Level-1 仿真验证

两个输入端都位于 $V_{REF} \approx 1.5\ \mathrm{V}$ 附近。

- **PMOS 输入对管。** 在 $V_{DD}$ 之下保持尾电流管 $M_T$ 与输入管饱和，需要
$$V_{in,CM} \le V_{DD} - |V_{OD,T}| - |V_{GS,P}| \approx 3 - (0.2\text{–}0.3) - (0.8 + 0.2\text{–}0.3) = 1.6\text{–}1.8\ \mathrm{V}$$
（过驱动电压取 $0.2\ \mathrm{V}$ 时为 $1.8\ \mathrm{V}$，取 $0.3\ \mathrm{V}$ 时为 $1.6\ \mathrm{V}$）。下限由 $M_A$ 和 $M_B$ 的饱和条件决定，非常低：$V_{in,CM} \ge \max(V_{GS,C}, V_E) - |V_{TH,P}| \approx 1.0 - 0.8 = 0.2\ \mathrm{V}$。因此 $V_{REF} \approx 1.5\ \mathrm{V}$ 可以轻松满足。
- **NMOS 输入对管。** 下限（保持 $M_T$ 饱和）为 $V_{in,CM} \ge V_{GS,N} + V_{OD,T} \approx 1.1\text{–}1.3\ \mathrm{V}$。若通过电平移位器将输出解耦、使其停留在 $V_{\mathrm{balanced}} \approx 1.9\text{–}2.0\ \mathrm{V}$ 附近，其上限可达 $V_{in,CM} \le V_{DD} - |V_{GS,C}| + V_{TH,N} \approx 2.6\text{–}2.7\ \mathrm{V}$。然而，若直接驱动 $V_E \approx 1.0\ \mathrm{V}$，第 4 步中 $M_B$ 的饱和条件已把输入共模限制在 $V_{REF} \le V_E + V_{TH,N} \approx 1.7\ \mathrm{V}$——也就是说，单级直接驱动时 NMOS 对管在输入共模上限上甚至**并不比** PMOS 对管更具优势。

只有当 $V_{REF}$ 远高于约 $1.7\ \mathrm{V}$ 且配合电平移位器时，从输入范围考虑才会倾向于 NMOS 输入级；而如此高的输出共模电平会白白损失该折叠式共源共栅放大器的正向输出摆幅。对于通常取在电源中点的 $V_{REF}$，起决定作用的仍是输出电平 $V_E$。

**Level-1 SPICE 验证。** 取典型的 $3\ \mathrm{V}$ 工艺参数（$V_{TH,N} = 0.7\ \mathrm{V}$，$|V_{TH,P}| = 0.8\ \mathrm{V}$，$\mu_n C_{ox} = 134\ \mu\mathrm{A/V}^2$，$\mu_p C_{ox} = 38.4\ \mu\mathrm{A/V}^2$，$\lambda = 0.1\ \mathrm{V}^{-1}$，$I_{\mathrm{tail}} = 200\ \mu\mathrm{A}$，放大器各管均按 $|V_{OD}| = 0.2\ \mathrm{V}$ 设计），在 $V_{REF} = 1.5\ \mathrm{V}$、目标 $V_E = 1.0\ \mathrm{V}$ 下：

| 实现方案 | 平衡输出 $V_{\mathrm{balanced}}$ | $V_E = 1.0\ \mathrm{V}$ 处增益 $A_v$ | 输入误差 $V_{out,CM} - V_{REF}$ | $M_B$ 距线性区余度 |
| --- | --- | --- | --- | --- |
| PMOS 输入 + NMOS 电流镜（$V_{OD,C} = 0.2\ \mathrm{V}$） | $0.90\ \mathrm{V}$ | $59$ | $+1.8\ \mathrm{mV}$ | $1.3\ \mathrm{V}$ |
| PMOS 输入 + NMOS 电流镜（$M_C$/$M_D$ 复制 $M_3$/$M_4$，$V_{OD,C} = 0.3\ \mathrm{V}$） | $0.99\ \mathrm{V}$ | $58$ | $+0.1\ \mathrm{mV}$ | $1.3\ \mathrm{V}$ |
| NMOS 输入 + PMOS 电流镜（$|V_{OD,C}| = 0.2\ \mathrm{V}$） | $2.00\ \mathrm{V}$ | $55$ | $-17.8\ \mathrm{mV}$ | $0.2\ \mathrm{V}$ |

进一步将 $V_{REF}$ 从 $1.5\ \mathrm{V}$ 提高到 $1.8\ \mathrm{V}$ 并保持 $V_E = 1.0\ \mathrm{V}$ 时，NMOS 输入方案的 $M_B$ 进入线性区（余度 $-0.1\ \mathrm{V}$），增益骤降至 $A_v \approx 2.3$，输入误差恶化至 $-41\ \mathrm{mV}$；而 PMOS 输入方案仍保持 $A_v \approx 61$ 与 $+1.7\ \mathrm{mV}$ 的极小误差。

### 结果

应采用 **PMOS 输入对管**（以 NMOS 电流镜为负载）。由于 $V_E$ 必须位于 $V_{GS3} = V_{TH,N} + V_{OD3} \approx 1.0\ \mathrm{V}$ 才能为 NMOS 电流源 $M_3$/$M_4$ 提供偏置，PMOS 对管加 NMOS 电流镜在平衡时自然产生一个 NMOS 的 $V_{GS}$。将电流镜按比例复制 $M_3$/$M_4$ 即可使环路几乎无系统失调地稳定在 $V_{out,CM} \approx V_{REF}$，并在 $1\ \mathrm{V}$ 附近拥有宽裕的输出电压余度，同时能够轻松容纳电源中点附近的 $V_{REF} \approx 1.5\ \mathrm{V}$。相反，NMOS 对管加 PMOS 电流镜在平衡时自然位于 $V_{DD} - |V_{GS,C}| \approx 1.9\text{–}2.0\ \mathrm{V}$，拉低到 $1\ \mathrm{V}$ 会产生较大的系统失调，且其输出侧输入管距离线性区仅约 $0.2\ \mathrm{V}$。

**常见错误。** 只根据输入共模范围来决定（“输入位于电源中点，所以两种类型都行，或者 NMOS 更快”）。起决定作用的约束是**输出** $V_E$ 的直流电平，它必须等于 NMOS 电流源的 $V_{GS}$。

**常见错误。** 以为 $V_E$ 驱动的是顶部的 PMOS 电流源。这里它驱动的是底部的 NMOS 电流源 $M_3$/$M_4$，这就是 $V_E$ 必须比地高约 $1\ \mathrm{V}$ 的原因；若驱动的是顶部 PMOS 电流源，结论将正好相反（应选 NMOS 输入对管配 PMOS 电流镜）。

**常见错误。** 断言 NMOS 方案完全无法工作。通过仔细偏置或增加电平移位器，它可以工作，但作为单级电路存在明显系统失调，且电压余度极小、对工艺敏感。
