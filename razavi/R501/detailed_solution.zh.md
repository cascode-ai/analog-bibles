# 详细步骤 - R501

**思路。** 沿环路追踪大信号（large-signal）下的一连串事件：很大的负输入电流将输入节点拉低使 $M_1$ 截止，$I_1$ 随后将 $M_1$ 的漏极向 $V_{DD}$ 充电拉高，使 PMOS 输出管 $M_2$ 截止。此时输出节点 $Y$ 的基尔霍夫电流定律（KCL）表明，只有下拉电流源（current source）$I_2$ 对输出总电容 $C_L$ 放电，从而决定了压摆率。

### 第 1 步 — 静态时的电路

把输入节点（$M_1$ 的栅极、$M_3$ 的漏极）记为 $A$，$M_1$ 的漏极（$M_2$ 的栅极）记为 $B$，输出节点记为 $Y$（$V_{\mathrm{out}}$，与图 1 标注一致）。静态时（$I_{\mathrm{in}} = 0$），各支路偏置电流为 $I_{D1} = I_1 = 1\ \mathrm{mA}$、$|I_{D2}| = I_2 = 1\ \mathrm{mA}$、$I_{D3} = I_3 = 10\ \mu\mathrm{A}$，且 $V_{\mathrm{out}} = V_{GS3}$。

本题题干未给出器件模型参数，且压摆率与这些参数无关。仅供参考，若采用同系列习题的典型 $0.5\ \mu\mathrm{m}$ 器件参数（$\mu_n C_{ox} = 134\ \mu\mathrm{A/V^2}$、$V_{THn} = 0.7\ \mathrm{V}$；$\mu_p C_{ox} = 38.4\ \mu\mathrm{A/V^2}$、$V_{THp} = -0.8\ \mathrm{V}$；忽略沟道长度调制）及饱和区平方律模型 $I_D = \tfrac{1}{2}\mu C_{ox}(W/L)V_{ov}^2$：

$$V_{ov1} = \sqrt{\frac{2I_1}{\mu_n C_{ox}(W/L)_1}} \approx 0.39\ \mathrm{V} \implies V_A = V_{GS1} \approx 1.09\ \mathrm{V},$$

$$|V_{ov2}| = \sqrt{\frac{2I_2}{\mu_p C_{ox}(W/L)_2}} \approx 0.72\ \mathrm{V} \implies V_B = V_{DD} - |V_{GS2}| \approx 1.48\ \mathrm{V},$$

$$V_{ov3} = \sqrt{\frac{2I_3}{\mu_n C_{ox}(W/L)_3}} = \sqrt{\frac{20\ \mu\mathrm{A}}{(134\ \mu\mathrm{A/V^2})(10)}} \approx 0.12\ \mathrm{V} \implies V_{\mathrm{out}} = V_{GS3} \approx 0.82\ \mathrm{V}.$$

三只晶体管均处于饱和区（$V_{DS1} \approx 1.48\ \mathrm{V} > V_{ov1}$，$V_{SD2} \approx 2.18\ \mathrm{V} > |V_{ov2}|$，$V_{DS3} \approx 1.09\ \mathrm{V} > V_{ov3}$）。

任意时刻输出节点 $Y$ 的 KCL（$C_L$ 为输出节点总电容，包含 $M_3$ 的栅极电容与 $M_2$ 的漏极电容）为：

$$C_L\frac{dV_{\mathrm{out}}}{dt} = I_{D2} - I_2,$$

其中 $I_{D2} \ge 0$ 是 PMOS 管 $M_2$ 注入节点 $Y$ 的电流。

### 第 2 步 — $M_1$ 截止，$B$ 上升，$M_2$ 截止

输入节点 $A$ 的 KCL 为 $C_A\,dV_A/dt = I_3 + I_{\mathrm{in}} - I_{D3}$。由于 $M_3$ 是源极接地的 NMOS 下拉管，反馈环路最多只能*减小* $M_3$ 从 $A$ 抽取的电流 $I_{D3}$（极限为 $I_{D3} = 0$），在 $V_A \ge 0$ 时无法向 $A$ 注入电流。因此，当施加很大的负输入电流（$I_{\mathrm{in}} < 0$ 且 $|I_{\mathrm{in}}| > I_3 = 10\ \mu\mathrm{A}$）时，净电流流出节点 $A$，将 $V_A$ 拉低至 $V_{TH1}$ 以下，使 **$M_1$ 截止**（$I_{D1} = 0$）。

$M_1$ 截止后，节点 $B$ 处再没有器件吸收 $I_1$，于是 $I_1$ 把 $B$ 向 $V_{DD}$ 充电拉高。（图 1 中 $M_1$ 两端并无补偿电容；即使像同系列习题那样在 $A$、$B$ 间跨接补偿电容 $C_C$，它也不连接输出节点 $Y$：在 $V_A$ 快速下降期间，$C_C$ 会先把负跳变前馈耦合到 $B$，待 $V_A$ 停止下降后再由 $I_1$ 通过 $C_C$ 给 $B$ 充电拉高；只要在 $V_{\mathrm{out}}$ 尚未触地前 $M_2$ 截止，$C_C$ 就不出现在输出端 KCL 中，也不会决定输出压摆率。）

由于 PMOS 管 $M_2$ 的源极接 $V_{DD}$，随着 $V_B$ 上升，其源栅电压 $V_{SG2} = V_{DD} - V_B$ 减小；一旦 $V_{SG2}$ 降到 $|V_{THp}|$ 以下（即 $V_B > V_{DD} - |V_{THp}|$），**$M_2$ 截止**，$I_{D2} = 0$。

### 第 3 步 — 输出压摆率

将 $I_{D2} = 0$ 代入节点 $Y$ 的 KCL，得：

$$C_L\frac{dV_{\mathrm{out}}}{dt} = 0 - I_2 \quad\Longrightarrow\quad \frac{dV_{\mathrm{out}}}{dt} = -\frac{I_2}{C_L} = -\frac{1\ \mathrm{mA}}{C_L}.$$

输出线性地**下降**；下降压摆率的幅值为 $SR = I_2/C_L = (1\ \mathrm{mA})/C_L$（带符号斜率为 $-I_2/C_L$）。例如，当 $C_L = 0.5\ \mathrm{pF}$ 时：

$$SR = \frac{1\ \mathrm{mA}}{0.5\ \mathrm{pF}} = 2\times 10^9\ \mathrm{V/s} = 2\ \mathrm{V/ns} \qquad \left(\frac{dV_{\mathrm{out}}}{dt} = -2\ \mathrm{V/ns}\right).$$

注意上下压摆的不对称性：输出**上升**时，有源 PMOS 管 $M_2$ 能提供远大于 $1\ \mathrm{mA}$ 的上拉电流（采用上述典型参数且 $V_B = 0$ 时可达约 $9\ \mathrm{mA}$）；而输出**下降**时，只能靠固定的下拉电流源 $I_2 = 1\ \mathrm{mA}$ 放电。

### 第 4 步 — 反馈状态与下降摆幅限制

在 $M_1$ 与 $M_2$ 截止期间，前向通路与反馈环路已经断开。此外，栅极接输出节点 $Y$ 的 $M_3$ 起始时为 $V_{GS3} \approx 0.82\ \mathrm{V}$，一旦 $V_{\mathrm{out}}$ 降到 $V_{THn} \approx 0.7\ \mathrm{V}$ 以下（在 $V_A \ge 0$ 时）也会截止。在实际电路中，$I_2$ 由真实晶体管电流源实现（而非能将 $V_{\mathrm{out}}$ 拉至负电位的理想电流源），当 $V_{\mathrm{out}}$ 接近地电位时 $I_2$ 会退出饱和区（saturation region），因此输出最多只能下降约 $0.8\ \mathrm{V}$。当负输入电流撤除或恢复正常后，$I_3$ 将节点 $A$ 重新充电至 $V_{TH1}$ 以上，$M_1$ 重新导通，$B$ 下降，$M_2$ 再次导通，环路重新取得控制。

### 结果

$$\frac{dV_{\mathrm{out}}}{dt} = -\frac{I_2}{C_L} = -\frac{1\ \mathrm{mA}}{C_L}$$

（下降压摆率幅值为 $I_2/C_L = (1\ \mathrm{mA})/C_L$；例如 $C_L = 0.5\ \mathrm{pF}$ 时为 $-2\ \mathrm{V/ns}$）。事件链为：$M_1$ 截止 → 其漏极 $B$ 向 $V_{DD}$ 上升 → PMOS 管 $M_2$ 截止 → 仅由 $I_2$ 对 $C_L$ 放电。

**常见错误。** 使用 $I_1/C_L$、$I_3/C_L$ 或 $I_1/C_C$。$I_1$ 只给节点 $B$（$M_2$ 的栅极）充电，$I_3$ 只向输入节点 $A$ 供电，而且即使在 $M_1$ 两端跨接补偿电容 $C_C$，它也不连接输出节点 $Y$；$M_2$ 截止后，输出端唯一对 $C_L$ 放电的电流是 $I_2$。

**常见错误。** 认为输出会**上升**。$M_1$ 截止使 $I_1$ 将 $B$ 向 $V_{DD}$ 拉高，从而使 PMOS 管 $M_2$ **截止**，于是输出失去上拉而下降。

**常见错误。** 把 $M_2$ 当作一直导通的 NMOS 源极跟随器（source follower）。$M_2$ 是源极接 $V_{DD}$ 的 PMOS 共源（common-source）器件，一旦其栅极升到距 $V_{DD}$ 不足 $|V_{THp}|$ 的位置，就不再流过电流。
