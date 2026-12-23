# 详细步骤 - A281

M10 是一个用作与 $C_c$ 串联的调零电阻的 n 沟道晶体管。其栅极接 $V_{DD}$，衬底接 $V_{SS}$，而源极和漏极均位于输出节点电压 $v_{\text{out}}$，因此它的栅源驱动电压和阈值电压（通过体效应）都会随 $v_{\text{out}}$ 变化。下面先求 M10 随 $v_{\text{out}}$ 变化的偏置点与截止电压，将其导通电阻与第二级跨导的倒数 $1/g_{m6}$ 对比，说明 $+1.5\text{ V}$ 附近补偿失效的机理，再给出物理上可行的电路改进方案。

### 第 1 步 — M10 的偏置与体效应

由于 M10 与补偿电容 $C_c$ 串联，没有直流电流流过。在深线性区（deep-triode region）导通时 $V_{DS10} = 0$，因此其源极和漏极（节点 17 与节点 7）处于相同的直流/低频输出电压 $v_{\text{out}}$。已知 $V_{G10} = V_{DD} = 2.5\text{ V}$、$V_{B10} = V_{SS} = -2.5\text{ V}$，则

$$
V_{GS10} = V_{DD} - v_{\text{out}} = 2.5\text{ V} - v_{\text{out}}, \qquad V_{SB10} = v_{\text{out}} - V_{SS} = v_{\text{out}} + 2.5\text{ V}.
$$

计入体效应（$\gamma_N = 0.35\ \mathrm{V^{1/2}}$，$2|\phi_F| = 0.5\text{ V}$，$V_{TN} = 0.7\text{ V}$），M10 的阈值电压为

$$
V_{T10} = V_{TN} + \gamma_N\!\left(\sqrt{2|\phi_F| + V_{SB10}} - \sqrt{2|\phi_F|}\right)
= 0.7 + 0.35\!\left(\sqrt{0.5 + v_{\text{out}} + 2.5} - \sqrt{0.5}\right)\text{ V}.
$$

随着 $v_{\text{out}}$ 升高，$V_{GS10}$ 线性减小，而 $V_{T10}$ 因体效应增大，过驱动电压 $V_{GS10} - V_{T10}$ 迅速收缩。

### 第 2 步 — M10 的导通电阻及与 $1/g_{m6}$ 的比较

在深线性区（$V_{DS10} \approx 0$），取 $(W/L)_{10} = 1/1 = 1$、$K'_N = 28\ \mu\mathrm{A/V^2}$，M10 的小信号沟道电阻为

$$
R_{10} = \frac{1}{K'_N (W/L)_{10}(V_{GS10} - V_{T10})}.
$$

在 $\pm 1.5\text{ V}$ 输出摆幅内计算 $V_{GS10}$、$V_{T10}$ 和 $R_{10}$ 如下：

| $v_{\text{out}}$ (V) | $V_{GS10}$ (V) | $V_{SB10}$ (V) | $V_{T10}$ (V) | $R_{10}$ |
| ---: | ---: | ---: | ---: | ---: |
| $-1.5$ | $4.00$ | $1.00$ | $0.88$ | $11.5\text{ k}\Omega$ |
| $0$ | $2.50$ | $2.50$ | $1.06$ | $24.8\text{ k}\Omega$ |
| $1.0$ | $1.50$ | $3.50$ | $1.15$ | $103\text{ k}\Omega$ |
| $1.32$ | $1.18$ | $3.82$ | $1.18$ | 截止（$\to \infty$） |
| $1.5$ | $1.00$ | $4.00$ | $1.19$ | 截止 |

令 $V_{GS10} = V_{T10}$，即 $2.5 - v_{\text{out}} = 0.7 + 0.35(\sqrt{3.0 + v_{\text{out}}} - \sqrt{0.5})$，解得截止点 $v_{\text{out}} \approx 1.32\text{ V}$（此时 $V_{T10} = V_{GS10} \approx 1.18\text{ V}$）。在 $v_{\text{out}} = 1.5\text{ V}$ 处，$V_{GS10} = 1.0\text{ V} < V_{T10} \approx 1.19\text{ V}$，M10 已完全截止。

为了将 $R_{10}$ 与第二级（M6–M7）的 $1/g_{m6}$ 比较并求出节点 4 的静态电压，先求解二极管连接的偏置串 M9（$W/L = 10/1$，PMOS，$V_{BS9} = 0$）与 M8（$W/L = 1/5$，NMOS，$V_{SB8} = 0$）。一阶估算先忽略沟道长度调制（$\lambda = 0$），由 $I_9 = I_8$ 得

$$
\frac{V_{GS8} - V_{TN}}{V_{SG9} - |V_{TP}|}
= \sqrt{\frac{K'_P (W/L)_9}{K'_N (W/L)_8}}
= \sqrt{\frac{8 \times 10}{28 \times (1/5)}} \approx 3.780,
$$

结合 $(V_{GS8} - 0.7) + (V_{SG9} - 0.7) = V_{DD} - V_{SS} - 1.4 = 3.6\text{ V}$，可得 $V_{SG9} - 0.7 \approx 0.753\text{ V}$（$V_{SG9} \approx 1.45\text{ V}$，$V_6 \approx 1.05\text{ V}$）以及

$$
I_8 = I_9 = \frac{1}{2}K'_P\left(\frac{W}{L}\right)_9 (V_{SG9} - |V_{TP}|)^2
\approx \frac{1}{2}(8\ \mu\mathrm{A/V^2})(10)(0.753\text{ V})^2 \approx 22.7\ \mu\text{A}.
$$

M7（$16/1$）镜像 M9（$10/1$），提供 $I_7 = (16/10)I_9 \approx 36.3\ \mu\text{A}$。直流平衡时 $I_6 = I_7 \approx 36.3\ \mu\text{A}$，且 $(W/L)_6 = 20/1$，故

$$
g_{m6} = \sqrt{2 K'_N (W/L)_6 I_6}
= \sqrt{2(28\ \mu\mathrm{A/V^2})(20)(36.3\ \mu\text{A})} \approx 202\ \mu\text{S}
\implies \frac{1}{g_{m6}} \approx 5.0\text{ k}\Omega,
$$
$$
V_{GS6} = V_{TN} + \sqrt{\frac{2 I_6}{K'_N (W/L)_6}} \approx 0.7 + 0.36 = 1.06\text{ V},
\qquad V_4 = V_{SS} + V_{GS6} \approx -1.44\text{ V}.
$$

（若在 $v_{\text{out}} = 0\text{ V}$ 处计入 $\lambda_N = \lambda_P = 0.01\ \mathrm{V^{-1}}$，结果为 $I_8 \approx 23.4\ \mu\text{A}$、$I_7 \approx 37.8\ \mu\text{A}$、$1/g_{m6} \approx 4.8\text{ k}\Omega$、$V_4 \approx -1.44\text{ V}$，所有物理结论保持不变。）

### 第 3 步 — 振荡的原因

当调零电阻 $R_{10}$ 与 $C_c$ 串联时，两级运放的传输零点为

$$
z_1 = \frac{1}{C_c\!\left(\frac{1}{g_{m6}} - R_{10}\right)} = -\frac{1}{C_c\!\left(R_{10} - \frac{1}{g_{m6}}\right)}.
$$

由于在整个 $\pm 1.5\text{ V}$ 摆幅内均有 $R_{10} \ge 11.5\text{ k}\Omega > 1/g_{m6} \approx 5.0\text{ k}\Omega$，该零点始终位于**左半平面（LHP）**而非右半平面（RHP）。在负半周（$v_{\text{out}} \le 0$），$R_{10}$ 保持适中（$11.5\text{–}24.8\text{ k}\Omega$），左半平面零点反而有助于相位裕度，同时密勒极点分裂充分，运放保持稳定。

但在单位增益跟随器组态（$\beta = 1$，对稳定性最严苛的反馈条件）下，当 $v_{\text{out}}$ 超过 $+1.0\text{ V}$ 并继续向 $+1.5\text{ V}$ 摆动时：

- 随着 $R_{10}$ 从 $1.0\text{ V}$ 处的 $103\text{ k}\Omega$ 急剧攀升并在 $1.32\text{ V}$ 处趋向 $\infty$，左半平面零点 $z_1 \approx -1/(R_{10} C_c)$ 向低频移动（推高单位增益频率），与此同时高频第三极点 $p_3 \approx -1/[R_{10}(C_I \| C_{II})]$ 迅速向次主极点 $p_2$ 下移，逐步抵消密勒极点分裂并使相位裕度骤降。
- 当 $v_{\text{out}} > 1.32\text{ V}$ 时，M10 完全**截止**（$R_{10} \to \infty$），$C_c$ 与输出端断开。此时运放退化为具有两个量级相当的高阻极点的未补偿两级放大器，单位增益环路的相位裕度接近零（计入寄生极点后变为负值），因而在 $\pm 1.5\text{ V}$ 正弦波的正峰值顶部发生振荡，与实测波形完全吻合。

### 第 4 步 — 解决办法

- **将 M10 移至 $C_c$ 的节点 4 侧（节点 4 与 $C_c$ 之间）：** 节点 4 为 M6 的栅极，在整个 $\pm 1.5\text{ V}$ 输出摆幅内几乎固定在 $V_4 = V_{SS} + V_{GS6} \approx -1.44\text{ V}$（仅变化约 $10\text{ mV}$）。保持 M10 的栅极接 $V_{DD} = 2.5\text{ V}$、衬底接 $V_{SS} = -2.5\text{ V}$，有
  $$V_{GS10} \approx 2.5 - (-1.44) = 3.94\text{ V}, \qquad V_{SB10} \approx 1.06\text{ V}, \qquad V_{T10} \approx 0.89\text{ V},$$
  导通电阻几乎恒定为 $R_{10} \approx 11.7\text{ k}\Omega$，使运放在整个摆幅内都保持稳定。将 M10 移至节点 4 后，还可进一步在节点 4 侧采用以 $V_4$ 为参考的复制/跟踪偏置电路驱动其栅极，使 $R_{10}$ 在工艺、电源与温度变化下精确跟踪 $1/g_{m6}$（或略大于 $1/g_{m6}$ 以把 $z_1$ 置于左半平面）。*（注意：若 M10 仍留在输出节点 7，则其栅极已经接在最高电源轨 $V_{DD} = 2.5\text{ V}$，而 $V_{DD} - 1.5\text{ V} = 1.0\text{ V} < V_{T10} \approx 1.19\text{ V}$，常规由 $V_{DD}$ 供电的跟踪偏置电路无法使其导通。）*
- **在 M10 上并联一个 PMOS 晶体管（构成 CMOS 传输门）：** 在输出侧的 M10 两端并联一个栅极接 $V_{SS} = -2.5\text{ V}$、衬底接 $V_{DD} = 2.5\text{ V}$ 的 p 沟道晶体管。取 $\gamma_P = 0.9\ \mathrm{V^{1/2}}$，该 PMOS 在 $v_{\text{out}} > -0.70\text{ V}$ 时导通；在 $v_{\text{out}} = +1.5\text{ V}$ 处，$V_{SG,P} = 4.0\text{ V}$ 而 $|V_{TP}| = 0.7 + 0.9(\sqrt{1.5} - \sqrt{0.5}) \approx 1.17\text{ V}$。由于 PMOS 的导通区（$v_{\text{out}} > -0.70\text{ V}$）与 NMOS 的导通区（$v_{\text{out}} < +1.32\text{ V}$）大范围重叠，并联组合在整个 $\pm 1.5\text{ V}$ 摆幅内均能可靠导通（若取 $(W/L)_P \approx (K'_N/K'_P)(W/L)_N = 3.5/1$，等效电阻在整个摆幅内可保持在 $11.5\text{–}15.9\text{ k}\Omega$）。
- **用无源电阻 $R_z$ 替代 M10：** 采用阻值为 $1/g_{m6}$ 量级（或略大以获得左半平面零点）的多晶硅或扩散电阻，其阻值不随 $v_{\text{out}}$ 变化，也不会发生截止。
