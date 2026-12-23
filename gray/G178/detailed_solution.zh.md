# 详细步骤 - G178

把共模输入 $V_{IC}$ 经电平移位射极跟随器向上推到差分对的发射极，再要求信号通路和偏置电流源中的每个晶体管都工作在正向有源区（不进入饱和）：每个 npn 管满足 $V_{CE} \ge V_{CE(sat),n} = 0.1\ \mathrm{V}$，每个 pnp 管满足 $V_{EC} \ge |V_{CE(sat),p}| = 0.1\ \mathrm{V}$。记 $V_{EB(on)} = |V_{BE(on),p}| = 0.7\ \mathrm{V}$、$V_{EC(sat)} = |V_{CE(sat),p}| = 0.1\ \mathrm{V}$、$V_{BE(on),n} = 0.7\ \mathrm{V}$。在纯共模输入（$v_{i+} = v_{i-} = V_{IC}$）且忽略基极电流时，电路左右对称，以左半边代表两半。

### 第 1 步 — 共模输入时的节点电压

pnp 射极跟随器 $Q_6$（$Q_7$）导通且基极接 $V_{IC}$，其发射极即 $Q_1$（$Q_2$）的基极，比 $V_{IC}$ 高一个 $V_{EB(on)}$；差分对 $Q_1$/$Q_2$ 的公共发射极再高一个 $V_{EB(on)}$：

$$
V_{B1} = V_{E6} = V_{IC} + V_{EB(on)} = V_{IC} + 0.7\ \mathrm{V},
$$

$$
V_{E1} = V_{B1} + V_{EB(on)} = V_{IC} + 2V_{EB(on)} = V_{IC} + 1.4\ \mathrm{V}.
$$

在 $Q_1$ 与 $Q_2$ 电流相等（忽略基极电流）时，二极管连接的 npn 管 $Q_3$ 将 $Q_1$ 的集电极固定在

$$
V_{C1} = -V_{EE} + V_{BE(on),n} = 0 + 0.7\ \mathrm{V} = 0.7\ \mathrm{V}.
$$

对于未接后级负载的对称电路，在晶体管匹配且存在有限厄利电压时，两侧基极电压相等（$V_{B2} = V_{B1}$、$V_{B4} = V_{B3}$）下的电流平衡 $I_{C2} = I_{C4}$ 使 $Q_2$/$Q_4$ 公共集电极处于同一电压，即 $V_{C2} = V_{C4} = V_{C1} = 0.7\ \mathrm{V}$。（即使接入后级电路使 $V_{C2}$ 处于其他电位，$V_{C1}$ 仍被 $Q_3$ 刚性钳位在 $0.7\ \mathrm{V}$，因而仍会施加下文相同的下限约束。）$Q_6$ 与 $Q_7$ 的集电极接 $-V_{EE} = 0$，$Q_5$、$Q_8$、$Q_9$ 的发射极接 $V_{CC}$。

### 第 2 步 — 下限

$Q_1$（以及对称的 $Q_2$）保持正向有源的条件为 $V_{EC1} = V_{E1} - V_{C1} \ge V_{EC(sat)}$：

$$
(V_{IC} + 1.4\ \mathrm{V}) - 0.7\ \mathrm{V} \ge 0.1\ \mathrm{V} \;\Rightarrow\; V_{IC} \ge -0.6\ \mathrm{V}.
$$

$Q_6$（以及对称的 $Q_7$）保持正向有源的条件为 $V_{EC6} = V_{E6} - V_{C6} \ge V_{EC(sat)}$：

$$
(V_{IC} + 0.7\ \mathrm{V}) - 0\ \mathrm{V} \ge 0.1\ \mathrm{V} \;\Rightarrow\; V_{IC} \ge -0.6\ \mathrm{V}.
$$

由于 $V_{BE(on),n} = V_{EB(on)} = 0.7\ \mathrm{V}$，$Q_1$/$Q_2$ 与 $Q_6$/$Q_7$ 在 $V_{IC,\min} = -0.6\ \mathrm{V}$ 处同时达到饱和边缘。与此同时，$Q_3$ 与 $Q_4$ 的 $V_{CE3} = V_{CE4} = 0.7\ \mathrm{V} \ge 0.1\ \mathrm{V}$，始终处于有源区。

### 第 3 步 — 上限

尾电流源 $Q_5$ 的发射极接 $V_{CC}$，集电极接 $V_{E1}$，保持正向有源条件 $V_{EC5} = V_{CC} - V_{E1} \ge V_{EC(sat)}$ 给出：

$$
V_{CC} - (V_{IC} + 1.4\ \mathrm{V}) \ge 0.1\ \mathrm{V} \;\Rightarrow\; V_{IC} \le V_{CC} - 1.5\ \mathrm{V}.
$$

跟随器的偏置电流源 $Q_8$、$Q_9$ 的集电极接 $V_{B1} = V_{E6}$，要求 $V_{EC8} = V_{CC} - (V_{IC} + 0.7\ \mathrm{V}) \ge 0.1\ \mathrm{V}$，即 $V_{IC} \le V_{CC} - 0.8\ \mathrm{V}$，比 $Q_5$ 的限制宽松 $0.7\ \mathrm{V}$。

### 第 4 步 — 共模输入范围与端点验算

综合最严格的下限与上限，得共模输入范围为：

$$
-0.6\ \mathrm{V} \le V_{IC} \le V_{CC} - 1.5\ \mathrm{V}
$$

（$V_{CC} \ge 0.9\ \mathrm{V}$ 时区间非空），该范围延伸到负电源轨 $-V_{EE} = 0$ 以下 $0.6\ \mathrm{V}$。验算两端点可确认各管均未饱和：
- 在 $V_{IC} = -0.6\ \mathrm{V}$ 处：$V_{E6} = V_{B1} = +0.1\ \mathrm{V}$、$V_{E1} = +0.8\ \mathrm{V}$、$V_{C1} = +0.7\ \mathrm{V}$，满足 $V_{EC6} = V_{EC1} = 0.1\ \mathrm{V}$。
- 在 $V_{IC} = V_{CC} - 1.5\ \mathrm{V}$ 处：$V_{E6} = V_{B1} = V_{CC} - 0.8\ \mathrm{V}$、$V_{E1} = V_{CC} - 0.1\ \mathrm{V}$，满足 $V_{EC5} = 0.1\ \mathrm{V}$、$V_{EC8} = 0.8\ \mathrm{V}$。

若没有射极跟随器 $Q_6$/$Q_7$，差分对发射极位于 $V_{IC} + 0.7\ \mathrm{V}$，而集电极仍在 $0.7\ \mathrm{V}$，故 $V_{EC1} = V_{IC}$。在 $V_{IC} = 0$ 时，$V_{E1} = V_{C1} = 0.7\ \mathrm{V}$（$V_{EC1} = 0\ \mathrm{V}$，已饱和），因此 $V_{EC1} \ge 0.1\ \mathrm{V}$ 会把共模范围限制在 $+0.1\ \mathrm{V} \le V_{IC} \le V_{CC} - 0.8\ \mathrm{V}$。$Q_6$/$Q_7$ 的 $V_{EB}$ 电平移位将整个共模输入范围向下平移 $0.7\ \mathrm{V}$，在保留高增益有源电流镜负载的同时补足了负电源轨侧所缺的电压余度。
