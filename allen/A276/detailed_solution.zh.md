# 详细步骤 - A276

先由电流镜比例求出各支路直流电流并校验所有晶体管的工作区；随后对非对称负载的第一级用诺顿等效（Norton equivalent）进行小信号分析，结合第二级求出总增益与输出电阻，再由单电容开路时间常数给出精确主极点及单位增益带宽，最后计算压摆率与直流功耗。

注意第一级的一个关键拓扑特征：它**不是**电流镜负载差分对。M2 的漏极直接接 $V_{DD} = +5\ \mathrm{V}$，M3 是由 M8 偏置的固定 p 沟道电流源负载，因此只有 M1 支路驱动第一级输出节点 $v_1$（M1/M3 漏极，接 M5 栅极）。第二级是以 n 沟道电流沉 M6 为负载的 p 沟道共源管 M5，密勒补偿电容 $C_c = 5\ \mathrm{pF}$，且无负载电容（$C_L = 0$）。所有器件按强反型饱和区平方律 $i_D = \frac{K'W}{2L}(v_{GS} - V_T)^2$ 计算直流偏置（直流电流忽略沟道长度调制），小信号参数取 $g_m = \sqrt{2K'(W/L)I_D}$ 与 $g_{ds} = 1/r_{ds} = \lambda I_D$。

### 第 1 步 — 直流电流与饱和区校验

$20\ \mu\mathrm{A}$ 基准电流源同时流过两个二极管连接器件 M8（p 沟道，$W/L = 2/1$）和 M7（n 沟道，$W/L = 1/1$）。忽略 $\lambda$ 时，各镜像支路电流严格按 $W/L$ 比例缩放：

| 器件 | 类型 | $W/L$ | 镜像参考/关系 | $I_D\ (\mu\mathrm{A})$ |
|---|---|---|---|---|
| M7、M8 | NMOS、PMOS | $1/1,\ 2/1$ | 基准支路 | $20$ |
| M4（尾电流） | NMOS | $1/1$ | 镜像 M7（$1:1$） | $20$ |
| M3（负载） | PMOS | $1/1$ | 镜像 M8（$1:2$） | $10$ |
| M6（电流沉） | NMOS | $5/1$ | 镜像 M7（$5:1$） | $100$ |
| M1、M2 | NMOS | $4/1,\ 4/1$ | 平分尾电流 $I_4$ | $10$ |
| M5（第二级） | PMOS | $10/1$ | 由 $I_6$ 决定 | $100$ |

M3 提供 $10\ \mu\mathrm{A}$，M1 吸收 $10\ \mu\mathrm{A}$，第一级输出节点 $v_1$ 电流平衡。M5 需流过 M6 的 $100\ \mu\mathrm{A}$，因 $(W/L)_5/I_5 = 10/100 = (W/L)_8/I_8 = 2/20$，其源栅电压恰好等于 M8 与 M3 的源栅电压：

$$
V_{OV8} = V_{OV3} = V_{OV5} = \sqrt{\frac{2I_8}{K'_P(W/L)_8}} = \sqrt{\frac{2(20\ \mu\mathrm{A})}{(8\ \mu\mathrm{A/V^2})(2)}} = 1.58\ \mathrm{V},
$$
$$
V_{SG8} = V_{SG3} = V_{SG5} = |V_{TP}| + V_{OV8} = 0.75 + 1.58 = 2.33\ \mathrm{V}.
$$

因此 $V_{D8} = V_{D3} = V_{G5} = 5\ \mathrm{V} - 2.33\ \mathrm{V} = +2.67\ \mathrm{V}$（满足 $V_{SD3} = V_{SG3} = V_{SD8} = 2.33\ \mathrm{V}$，即使计入 $\lambda_P$ 时 M8–M3 镜像也完全自洽）。在标称 $V_{CM} = 0\ \mathrm{V}$、$V_{out} = 0\ \mathrm{V}$ 处核对其余器件的过驱动电压与饱和条件：

- **M7、M4、M6**：$V_{OV7} = \sqrt{2(20\ \mu\mathrm{A})/[(24\ \mu\mathrm{A/V^2})(1)]} = 1.29\ \mathrm{V}$，$V_{GS7} = 0.75 + 1.29 = 2.04\ \mathrm{V}$，故 $V_{D7} = -5 + 2.04 = -2.96\ \mathrm{V}$。
- **M1、M2**：$V_{OV1} = \sqrt{2(10\ \mu\mathrm{A})/[(24\ \mu\mathrm{A/V^2})(4)]} = 0.46\ \mathrm{V}$，$V_{GS1} = 0.75 + 0.46 = 1.21\ \mathrm{V}$，在 $V_{CM} = 0\ \mathrm{V}$ 时尾节点电位 $V_S = -1.21\ \mathrm{V}$。
- **饱和区校验**：$V_{SD3} = 2.33\ \mathrm{V} > 1.58\ \mathrm{V}$；$V_{DS4} = 3.79\ \mathrm{V} > 1.29\ \mathrm{V}$；$V_{DS1} = 3.88\ \mathrm{V} > 0.46\ \mathrm{V}$；$V_{DS2} = 6.21\ \mathrm{V} > 0.46\ \mathrm{V}$；且 $V_{out} = 0\ \mathrm{V}$ 时 $V_{SD5} = 5.00\ \mathrm{V} > 1.58\ \mathrm{V}$、$V_{DS6} = 5.00\ \mathrm{V} > 1.29\ \mathrm{V}$。全部八个晶体管均深处饱和区。

### 第 2 步 — 第一级小信号增益（$G_{mI}$、$R_I$ 与 $A_1$）

对 $I_1 = I_2 = 10\ \mu\mathrm{A}$ 的匹配输入对与 $I_3 = 10\ \mu\mathrm{A}$ 的负载管 M3：

$$
g_{m1} = g_{m2} = \sqrt{2K'_N(W/L)_1 I_1} = \sqrt{2(24\ \mu\mathrm{A/V^2})(4)(10\ \mu\mathrm{A})} = 43.82\ \mu\mathrm{S},
$$
$$
r_{ds1} = r_{ds2} = \frac{1}{\lambda_N I_1} = \frac{1}{(0.01\ \mathrm{V^{-1}})(10\ \mu\mathrm{A})} = 10.0\ \mathrm{M\Omega},\qquad
r_{ds3} = \frac{1}{\lambda_P I_3} = \frac{1}{(0.02\ \mathrm{V^{-1}})(10\ \mu\mathrm{A})} = 5.00\ \mathrm{M\Omega},
$$
且 $r_{ds4} = 1/[(0.01\ \mathrm{V^{-1}})(20\ \mu\mathrm{A})] = 5.00\ \mathrm{M\Omega}$。

由于 M1 与 M2 的漏极负载不对称，最严谨的精确解法是在节点 $v_1$ 处建立**诺顿等效**（$A_1 = -G_{mI}R_I$）：

1. **短路跨导 $G_{mI}$**：将节点 $v_1$ 交流接地（$v_1 = 0$）时，两只匹配输入管的漏极均处于交流地，电路恢复对称。施加差模输入 $v_{g1} = +v_{in}/2$、$v_{g2} = -v_{in}/2$，尾节点严格保持 $v_s = 0$，短路输出电流为 $i_{sc} = i_{d1}\big|_{v_1 = 0} = g_{m1}v_{in}/2$，故
   $$
   G_{mI} = \frac{g_{m1}}{2} = 21.91\ \mu\mathrm{S}.
   $$
2. **精确开路输出电阻 $R_I$**：令 $v_{g1} = v_{g2} = 0$，从节点 $v_1$ 看进去为 $r_{ds3}$ 与 M1 漏极等效电阻 $R_{o,M1}$ 的并联。M1 的源极并未接地，而是看到 M2（从源极看入为 $1/g_{m2} \parallel r_{ds2}$）与 $r_{ds4}$ 的并联负反馈电阻：
   $$
   R_S = \frac{1}{g_{m2}}\parallel r_{ds2}\parallel r_{ds4} \approx \frac{1}{g_{m2}} = 22.8\ \mathrm{k\Omega}\quad(\text{精确值 }22.7\ \mathrm{k\Omega}).
   $$
   在源极负反馈 $R_S$ 下（且不同于五管 OTA，这里没有电流镜把 M2 的漏极电流反射回节点 $v_1$），
   $$
   R_{o,M1} = r_{ds1}(1 + g_{m1}R_S) + R_S \approx 2r_{ds1} = 20.0\ \mathrm{M\Omega}\quad(\text{精确值 }19.96\ \mathrm{M\Omega}),
   $$
   $$
   R_I = r_{ds3}\parallel R_{o,M1} \approx r_{ds3}\parallel 2r_{ds1} = \frac{1}{g_{ds3} + g_{ds1}/2} = \frac{1}{(0.02 + 0.005)\ \mathrm{V^{-1}}\times 10\ \mu\mathrm{A}} = 4.00\ \mathrm{M\Omega}
   $$
   （精确节点分析值 $3.998\ \mathrm{M\Omega}$）。因此精确第一级小信号增益为
   $$
   A_1 = \frac{v_1}{v_{in}} = -G_{mI}R_I = -(21.91\ \mu\mathrm{S})(4.00\ \mathrm{M\Omega}) = -87.6\quad(\text{精确节点值 }-87.60).
   $$

*教材虚地半电路近似*：若在 $v_1$ 自由摆动时仍将共源节点近似视作交流虚地（$v_s \approx 0$），则 M1 漏极电阻由 $2r_{ds1}$ 退化为 $r_{ds1}$，得到
$$
R_{I,\mathrm{hc}} = r_{ds1}\parallel r_{ds3} = \frac{1}{(\lambda_N + \lambda_P)(10\ \mu\mathrm{A})} = 3.33\ \mathrm{M\Omega},\qquad
A_{1,\mathrm{hc}} = -\frac{g_{m1}}{2}R_{I,\mathrm{hc}} = -73.0.
$$
由于 $v_1$ 摆动实际上会经由 $r_{ds1}$ 带动尾节点移动 $v_s \approx \frac{g_{ds1}}{2g_{m1}}v_1 \approx -0.10\,v_{in}$，该虚地近似使 $R_I$ 和 $|A_1|$ 偏低 $20\%$，但在教材手算中亦常被采用。

### 第 3 步 — 第二级、输出电阻与总电压增益

对 M5（$W/L = 10/1$，$I_5 = 100\ \mu\mathrm{A}$）与 M6（$W/L = 5/1$，$I_6 = 100\ \mu\mathrm{A}$）：

$$
g_{m5} = \sqrt{2K'_P(W/L)_5 I_5} = \sqrt{2(8\ \mu\mathrm{A/V^2})(10)(100\ \mu\mathrm{A})} = 126.5\ \mu\mathrm{S},
$$
$$
r_{ds5} = \frac{1}{\lambda_P I_5} = 500\ \mathrm{k\Omega},\qquad
r_{ds6} = \frac{1}{\lambda_N I_6} = 1.00\ \mathrm{M\Omega}.
$$

直流下（$C_c$ 开路）且 $v_{in} = 0$ 时，$v_1 = 0$，低频开环输出电阻即为

$$
R_{out} = R_{II} = r_{ds5}\parallel r_{ds6} = \frac{1}{(\lambda_P + \lambda_N)(100\ \mu\mathrm{A})} = \frac{1}{(0.03\ \mathrm{V^{-1}})(100\ \mu\mathrm{A})} = 333\ \mathrm{k\Omega}\quad(333.3\ \mathrm{k\Omega}).
$$

反相共源第二级增益为

$$
A_2 = \frac{v_{out}}{v_1} = -g_{m5}R_{II} = -(126.5\ \mu\mathrm{S})(333.3\ \mathrm{k\Omega}) = -42.2\quad(-42.16).
$$

两级反相放大器级联得到总小信号差模电压增益（采用未舍入中间值计算）：

$$
\frac{v_{out}}{v_{in}} = A_1A_2 = (-87.60)(-42.16) = +3.69\times 10^3\quad(\text{取 }R_I = 4.00\ \mathrm{M\Omega}\text{ 时为 }+3.70\times 10^3).
$$

（在虚地半电路近似 $R_{I,\mathrm{hc}} = 3.33\ \mathrm{M\Omega}$ 下，$A_v = (-73.03)(-42.16) = +3.08\times 10^3 \approx +3.1\times 10^3$。）

极性校验：升高 $+$ 输入端（M1 栅极）使 $i_{D1}$ 增大、节点 $v_1$ 下降，从而增大 $V_{SG5}$ 并使 $v_{out}$ 上升，故 $v_{out}/v_{in} > 0$。

### 第 4 步 — 主极点 $p_1$ 与单位增益带宽 $\mathrm{GB}$

因无负载电容（$C_L = 0$）且题中未计入器件寄生电容，$C_c = 5\ \mathrm{pF}$ 是小信号网络中**唯一**的电容。其开路等效电阻 $R_{C_c} = R_I + R_{II} + g_{m5}R_IR_{II}$ 给出传递函数 $H(s) = v_{out}(s)/v_{in}(s)$ 的精确单极点：

$$
p_1 = -\frac{1}{C_c\big(R_I + R_{II} + g_{m5}R_IR_{II}\big)}.
$$

- **精确第一级输出电阻（$R_I = 4.00\ \mathrm{M\Omega}$，$R_I + R_{II} + g_{m5}R_IR_{II} = 173.0\ \mathrm{M\Omega}$）**：
  $$
  p_1 = -\frac{1}{(5\ \mathrm{pF})(173.0\ \mathrm{M\Omega})} = -1.16\times 10^3\ \mathrm{rad/s}\quad(-184\ \mathrm{Hz}).
  $$
  采用密勒电容形式 $-1/[R_IC_c(1 + g_{m5}R_{II})]$ 同样得到 $-1.16\times 10^3\ \mathrm{rad/s}$（$-184\ \mathrm{Hz}$）；若省略 $+1$ 项取 $-1/(g_{m5}R_{II}R_IC_c)$，则得 $-1.19\times 10^3\ \mathrm{rad/s}$（$-189\ \mathrm{Hz}$）。
- **虚地半电路近似（$R_{I,\mathrm{hc}} = 3.33\ \mathrm{M\Omega}$，$R_I + R_{II} + g_{m5}R_IR_{II} = 144.2\ \mathrm{M\Omega}$）**：
  $$
  p_{1,\mathrm{hc}} = -\frac{1}{(5\ \mathrm{pF})(144.2\ \mathrm{M\Omega})} = -1.39\times 10^3\ \mathrm{rad/s}\quad(-221\ \mathrm{Hz})
  $$
  （若将 $1 + g_{m5}R_{II}$ 进一步简化为 $g_{m5}R_{II}$，则 $-1/(g_{m5}R_{II}R_{I,\mathrm{hc}}C_c) = -1.42\times 10^3\ \mathrm{rad/s} \approx -226\ \mathrm{Hz}$）。

在标准主极点近似（$p_1 \approx -1/(g_{m5}R_{II}R_IC_c)$）下，$R_I$ 在增益带宽积中精确消去，单位增益带宽等于第一级短路跨导除以 $C_c$：

$$
\mathrm{GB} = |p_{1,\text{近似}}|\cdot A_v = \frac{G_{mI}}{C_c} = \frac{g_{m1}/2}{C_c} = \frac{21.91\ \mu\mathrm{S}}{5\ \mathrm{pF}} = 4.38\times 10^6\ \mathrm{rad/s} = 0.70\ \mathrm{MHz}\quad(0.697\ \mathrm{MHz}).
$$

*合理性校核*：
- 在简化极点 $-1/(g_{m5}R_{II}R_IC_c)$ 下，两种 $R_I$ 模型均满足 $|p_1|\cdot A_v = (1186\ \mathrm{rad/s})(3695) = (1423\ \mathrm{rad/s})(3079) = 4.38\times 10^6\ \mathrm{rad/s}$。
- 若取精确单电容极点，则 $|p_1|\cdot A_v = (1157\ \mathrm{rad/s})(3693) = 4.27\times 10^6\ \mathrm{rad/s}$（$0.680\ \mathrm{MHz}$）；进一步计入 $C_c$ 引起的右半平面前馈零点 $z_1 = g_{m5}/C_c = 2.53\times 10^7\ \mathrm{rad/s}$（$4.03\ \mathrm{MHz}$），精确求解 $|H(j\omega)| = 1$ 得 $4.33\times 10^6\ \mathrm{rad/s}$（$0.690\ \mathrm{MHz}$），与 $\mathrm{GB} \approx 0.70\ \mathrm{MHz}$ 相差不到 $1\%$。

### 第 5 步 — 压摆率与直流功耗

补偿电容 $C_c$ 经由第一级输出节点 $v_1$ 充放电：

- **正压摆（$v_{in} \gg 0$）**：M1 吸收全部 $20\ \mu\mathrm{A}$ 尾电流，M2 截止。M3 向 $v_1$ 注入 $10\ \mu\mathrm{A}$，故净从 $v_1$（及 $C_c$）抽出的电流为 $I_{1,\max} - I_3 = 20 - 10 = 10\ \mu\mathrm{A}$。节点 $v_1$ 仅略微下降即可使 M5 提供 $I_6 + 10\ \mu\mathrm{A} = 110\ \mu\mathrm{A}$，输出上升速率为 $\mathrm{SR}^+ = +10\ \mu\mathrm{A}/5\ \mathrm{pF} = +2\ \mathrm{V/\mu s}$。
- **负压摆（$v_{in} \ll 0$）**：M1 截止，M2 将全部 $20\ \mu\mathrm{A}$ 尾电流直接引入 $V_{DD}$。M3 向 $v_1$ 注入 $10\ \mu\mathrm{A}$ 并经 $C_c$ 流入 $v_{out}$；由于 $C_L = 0$ 且 M6 可吸收 $100\ \mu\mathrm{A} \gg 10\ \mu\mathrm{A}$，M5 只需将电流微降至 $90\ \mu\mathrm{A}$ 而不会截止，输出下降速率为 $\mathrm{SR}^- = -10\ \mu\mathrm{A}/5\ \mathrm{pF} = -2\ \mathrm{V/\mu s}$。

因此正负压摆率对称：

$$
\mathrm{SR} = \frac{10\ \mu\mathrm{A}}{5\ \mathrm{pF}} = 2\ \mathrm{V/\mu s}.
$$

最后，将跨接在总电源电压 $V_{DD} - V_{SS} = 5 - (-5) = 10\ \mathrm{V}$ 之间的三条支路电流相加——偏置支路（M8–$20\ \mu\mathrm{A}$–M7：$20\ \mu\mathrm{A}$）、差分级（M3/M1 与 M2 经尾管 M4：$10 + 10 = 20\ \mu\mathrm{A}$）以及输出级（M5–M6：$100\ \mu\mathrm{A}$）——得直流功耗：

$$
P_{diss} = (V_{DD} - V_{SS})\,(I_{\text{bias}} + I_4 + I_6) = (10\ \mathrm{V})(20 + 20 + 100)\ \mu\mathrm{A} = 1.4\ \mathrm{mW}.
$$
