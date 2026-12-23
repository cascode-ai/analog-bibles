# 详细步骤 - grsim-08-23

$M_2$ 和 $R_1$ 设定一个参考电流，$M_3$ 和 $M_5$ 把它镜像到 $M_1$ 和 $M_6$ 的漏极。由于 $V_{GD6}=0$，$M_1$ 的漏极与输出端的直流电压相同，因此 $M_4$ 的 $V_{DS4}=0$：它没有直流电流，相当于一个阻值由 $V_c$ 设定的线性电阻。先求直流偏置；再求 $M_4$ 的受控电阻（计入体效应），由精确节点方程推导增益与输出电阻（并结合并联反馈解释），与 ngspice 仿真结果对比；最后分析两种控制电压下完整的大信号传输特性。

### 第 1 步 — 偏置电流

$M_2$ 为二极管连接，处于饱和区，$\tfrac12\mu_pC_{ox}(W/L)_2=\tfrac12(30\ \mu\mathrm{A/V^2})(20/1)=300\ \mu\mathrm{A/V^2}$ 且 $V_{BS2}=0$。令 $I_{D2}$ 等于流过 $R_1=10\ \mathrm{k}\Omega$ 的电流，得

$$
300\ \mu\mathrm{A/V^2}\,(V_{SG2}-0.8)^2=\frac{5-V_{SG2}}{10\ \mathrm{k\Omega}}\ \Rightarrow\ 3(V_{SG2}-0.8)^2+(V_{SG2}-0.8)-4.2=0,
$$

取正根得

$$
V_{SG2}=1.8282\ \mathrm{V}\ (\approx1.83\ \mathrm{V}),\qquad I_{D2}=\frac{5-1.8282}{10\ \mathrm{k\Omega}}=317.18\ \mu\mathrm{A}\ (\approx317\ \mu\mathrm{A}).
$$

$M_3$ 和 $M_5$ 的 $W/L=20/1$、$V_{SG}$ 与 $M_2$ 相同，且 $V_{BS}=0$、$\lambda_p=0$，因此只要处于饱和区（$V_{SD}\ge V_{SG2}-|V_{tp}|=1.028\ \mathrm{V}$，即漏极电压 $\le3.972\ \mathrm{V}$），便精确镜像得到 $I_{D3}=I_{D5}=317.18\ \mu\mathrm{A}$。

由于调节 $V_i$ 使直流 $V_{GD6}=0$，节点 $a$（$M_1$ 漏极 / $M_6$ 栅极）与输出端 $o$ 的直流电位相等，故 $V_{DS4}=0$，$I_{D4}=0$。$M_3$ 的电流全部流入 $M_1$，$M_5$ 的电流全部流入 $M_6$。由 $\tfrac12\mu_nC_{ox}(W/L)_{1,6}=\tfrac12(60\ \mu\mathrm{A/V^2})(20/1)=600\ \mu\mathrm{A/V^2}$ 得：

$$
I_{D1}=I_{D6}=317.18\ \mu\mathrm{A},\qquad V_{GS1}=V_{GS6}=0.8+\sqrt{\frac{317.18\ \mu\mathrm{A}}{600\ \mu\mathrm{A/V^2}}}=1.5271\ \mathrm{V}.
$$

因此直流工作点为 $V_i=V_a=V_o=1.5271\ \mathrm{V}$（约 $1.53\ \mathrm{V}$）。验算工作区：$M_1$、$M_6$ 满足 $V_{DS}=V_{GS}>V_{GS}-V_{tn}=0.7271\ \mathrm{V}$（饱和区）；$M_3$、$M_5$ 满足 $V_{SD}=5-1.5271=3.473\ \mathrm{V}>1.028\ \mathrm{V}$（饱和区）；$I_{D4}=0$。

### 第 2 步 — 作为受控电阻的 $M_4$

在线性区（triode region），$I_{D4}=\mu_nC_{ox}(W/L)_4[(V_{GS4}-V_{t4})V_{DS4}-\tfrac12V_{DS4}^2]$。在 $V_{DS4}=0$ 处，$\partial I_{D4}/\partial V_{G4}$ 和 $\partial I_{D4}/\partial V_{B4}$ 均正比于 $V_{DS4}$ 而为零（$g_{m4}=g_{mb4}=0$），因此 $M_4$ 在工作点处纯等效为一个对称的二端小信号电阻：

$$
R_4=\frac{1}{\mu_nC_{ox}(W/L)_4(V_{GS4}-V_{t4})},\qquad \mu_nC_{ox}(W/L)_4=(60\ \mu\mathrm{A/V^2})(5/2)=150\ \mu\mathrm{A/V^2}.
$$

沟道两端电位均为 $V_{SB4}=1.5271\ \mathrm{V}$（高于接地的衬底），因此阈值电压必须计入体效应：

$$
V_{t4}=0.8+0.5\left(\sqrt{0.6+1.5271}-\sqrt{0.6}\right)=1.1419\ \mathrm{V}\ (\approx1.14\ \mathrm{V}).
$$

用未舍入中间值计算 $R_4$：

| $V_c$ | $V_{GS4}-V_{t4}=V_c-V_o-V_{t4}$ | $R_4$ |
|---|---|---|
| 3 V | $3-1.5271-1.1419=0.3310\ \mathrm{V}$ | $20.14\ \mathrm{k\Omega}$ |
| 4 V | $4-1.5271-1.1419=1.3310\ \mathrm{V}$ | $5.009\ \mathrm{k\Omega}$ |

若忽略体效应，则 $V_{t4}=0.8\ \mathrm{V}$，得到的电阻明显偏小（$9.91\ \mathrm{k}\Omega$ 和 $3.99\ \mathrm{k}\Omega$，对应错误增益约 7.6 和 2.5）。

### 第 3 步 — 小信号增益与输出电阻

用未舍入的偏置电流和过驱动电压计算跨导：

$$
g_{m1}=g_{m6}=\frac{2I_D}{V_{GS}-V_{tn}}=\frac{2(317.18\ \mu\mathrm{A})}{0.72707\ \mathrm{V}}=0.8725\ \mathrm{mS}.
$$

由于 $\lambda_n=\lambda_p=0$，$M_3$ 和 $M_5$ 对小信号相当于开路，$M_1$、$M_6$ 的输出电阻为无穷大。设 $M_1$ 漏极（$M_6$ 栅极）小信号电压为 $v_a$，对节点 $a$ 和输出节点 $o$ 列 KCL：

$$
\begin{aligned}
a:&\quad g_{m1}v_i+\frac{v_a-v_o}{R_4}=0\ \Longrightarrow\ \frac{v_o-v_a}{R_4}=g_{m1}v_i,\\
o:&\quad g_{m6}v_a+\frac{v_o-v_a}{R_4}=0 .
\end{aligned}
$$

将第一式代入第二式得 $v_a=-(g_{m1}/g_{m6})v_i=-v_i$，再由第一式得 $v_o=v_a+g_{m1}R_4v_i$：

$$
\frac{v_o}{v_i}=g_{m1}\left(R_4-\frac{1}{g_{m6}}\right)=g_{m1}R_4-1 .
$$

用未舍入中间值计算：

| $V_c$ | $g_{m1}R_4$ | $v_o/v_i$ |
|---|---|---|
| 3 V | 17.57 | 16.57（$\approx16.6$） |
| 4 V | 4.370 | 3.370（$\approx3.37$） |

增益为同相：$M_1$ 反相送到节点 $a$，$M_6$ 再反相一次。

求输出电阻时令输入短路（$v_i=0$），向输出端 $o$ 注入测试电流 $i_t$。此时 $M_1$ 无小信号电流，节点 $a$ 的 KCL 迫使 $(v_a-v_o)/R_4=0 \Rightarrow v_a=v_o$，即 $M_6$ 相当于二极管连接器件，承担全部测试电流 $i_t=g_{m6}v_o$，因此

$$
R_{\text{out}}=\frac{v_o}{i_t}=\frac{1}{g_{m6}}=1.146\ \mathrm{k\Omega}\ (\approx1.15\ \mathrm{k\Omega}),
$$

与 $V_c$ 无关。

*（反馈说明：$M_4$ 构成围绕 $M_6$ 的电压并联反馈（shunt–shunt feedback），反馈系数 $f=-1/R_4$，二端口环路增益 $T=g_{m6}R_4$。由于 $\lambda=0$，在环路增益较低时单向二端口分析忽略经 $R_4$ 的直接前馈 $y_{21f}=-1/R_4$ 会带来明显误差，直接列节点方程既简洁又精确；单向二端口近似 $a/(1+T)$ 会给出 $v_o/v_i=(g_mR_4)^2/(1+g_mR_4)\approx16.6$ / $3.56$ 和 $R_{\text{out}}=R_4/(1+g_mR_4)\approx1.08\ \mathrm{k\Omega}$ / $0.93\ \mathrm{k\Omega}$。）*

### 第 4 步 — 与 SPICE 比较

采用 level-1 模型，参数取题给的 $\mu C_{ox}$、$V_t$、$\lambda=0$、$\gamma_n=0.5\ \mathrm{V^{1/2}}$ 和 $2\phi_f=0.6\ \mathrm{V}$（`phi=0.6`），所有衬底接各自电源轨（NMOS 接地，PMOS 接 $V_{DD}$）。设 $V_i=1.527068\ \mathrm{V}$ 以精确满足 $V_{GD6}=0$。小信号电压增益与输出电阻用 `.tf v(o) Vi` 求得（并用 `.ac` 交叉验证一致）。

```spice
* grsim-08-23 variable-gain amplifier
.model nm nmos level=1 kp=60u vto=0.8 lambda=0 gamma=0.5 phi=0.6
.model pm pmos level=1 kp=30u vto=-0.8 lambda=0 gamma=0.5 phi=0.6
VDD vdd 0 5
M2 g2 g2 vdd vdd pm w=20u l=1u
R1 g2 0 10k
M3 a g2 vdd vdd pm w=20u l=1u
M5 o g2 vdd vdd pm w=20u l=1u
M1 a in 0 0 nm w=20u l=1u
M6 o a 0 0 nm w=20u l=1u
M4 o vc a 0 nm w=5u l=2u
Vc vc 0 3
Vi in 0 dc 1.527068 ac 1
.control
op
print v(a) v(o) @m1[id] @m2[id] @m3[id] @m4[id] @m5[id] @m6[id] @m4[gds]
tf v(o) Vi
print transfer_function output_impedance_at_v(o)
alter Vc dc=4
op
print @m4[gds]
tf v(o) Vi
print transfer_function output_impedance_at_v(o)
alter Vc dc=3
dc Vi 0 3 0.5m
alter Vc dc=4
dc Vi 0 3 0.5m
quit
.endc
.end
```

| 物理量 | 手算（未舍入中间值） | ngspice |
|---|---|---|
| $I_{D1}$、$I_{D2}$、$I_{D3}$、$I_{D5}$、$I_{D6}$ | 317.2 µA | 317.2 µA |
| $I_{D4}$ | 0 | $-0.28\ \mathrm{nA}\ (\approx 0)$ |
| $V_a$、$V_o$ | 1.5271 V | 1.5271 V |
| $R_4$，$V_c=3\ \mathrm{V}$ / $4\ \mathrm{V}$ | 20.14 kΩ / 5.009 kΩ | 20.14 kΩ / 5.009 kΩ |
| 增益 $v_o/v_i$，$V_c=3\ \mathrm{V}$ | 16.57 | 16.57 |
| 增益 $v_o/v_i$，$V_c=4\ \mathrm{V}$ | 3.370 | 3.370 |
| $R_{\text{out}}$（两种 $V_c$） | 1.146 kΩ | 1.146 kΩ |

手算与 level-1 ngspice 仿真结果在四位有效数字内完全吻合。

### 第 5 步 — 大信号传输特性

![Vc = 3 V（蓝色实线）和 Vc = 4 V（橙色虚线）时输出电压 Vo 随输入电压 Vi（0 至 3 V）变化的曲线：两条曲线均以斜率 16.6 和 3.37 经过工作点（1.527 V，1.527 V）；低输入平台分别为 0.15 V（3 V）和 0.69 V（4 V）；高输入时 3 V 曲线达峰值 4.84 V 后缓降至 4.37 V，4 V 曲线达峰值 4.16 V 后回落至 1.12 V](/q/grsim-08-23/solution-transfer.zh.svg)

- **$V_i$ 较低时（$V_i\le0.8\ \mathrm{V}$，$M_1$ 截止）。** $M_1$ 截止后，$M_3$ 的电流自左向右经 $M_4$ 流入输出节点 $o$，$M_6$ 在线性区同时吸收 $I_{D3}+I_{D5}$：
  - $V_c=3\ \mathrm{V}$ 时，$M_4$（此时输出端 $V_o=0.154\ \mathrm{V}$ 为源极，$V_{GS4}-V_{t4}=2.00\ \mathrm{V}$）在 $300\ \mu\mathrm{A}<317\ \mu\mathrm{A}$ 处饱和，把 $M_3$ 推入线性区并将 $V_a$ 拉高至 $4.21\ \mathrm{V}$。$M_6$ 栅极被强驱动，只需很小的 $V_o=0.154\ \mathrm{V}$（约 $0.15\ \mathrm{V}$）即可吸收 $617\ \mu\mathrm{A}$。
  - $V_c=4\ \mathrm{V}$ 时，$M_4$ 在线性区导通更强，以更小的压降即可通过全部 $317\ \mu\mathrm{A}$，从而把 $V_a$ 维持在低得多的 $1.91\ \mathrm{V}$。由于 $M_6$ 过驱动较小（$1.11\ \mathrm{V}$），吸收 $634\ \mu\mathrm{A}$ 需要更大的 $V_{DS6}$，故低输入平台反而更高，为 $V_o=0.685\ \mathrm{V}$（约 $0.69\ \mathrm{V}$）。
- **工作点附近（$V_i=V_o=1.527\ \mathrm{V}$）。** 两条曲线都以上述小信号斜率（$16.6$ 和 $3.37$）经过 $(1.527\ \mathrm{V},\ 1.527\ \mathrm{V})$。增益更高的 $V_c=3\ \mathrm{V}$ 档位线性输入范围窄得多：由于 $V_{GS4}-V_{t4}=0.331\ \mathrm{V}$ 较小且 $V_o$ 急剧上升，$M_4$ 在 $V_i\approx1.537\ \mathrm{V}$（仅高于工作点 $10\ \mathrm{mV}$）即夹断进入饱和区，使 $V_o$ 从约 $1.83\ \mathrm{V}$ 陡升至约 $4.16\ \mathrm{V}$；局部斜率保持在 $16.6\pm20\%$ 以内的范围仅约 $1.524\text{–}1.530\ \mathrm{V}$。而 $V_c=4\ \mathrm{V}$ 时 $M_4$ 一直保持在线性区直至 $V_i\approx1.746\ \mathrm{V}$，斜率保持在 $3.37\pm20\%$ 以内的范围宽得多，约为 $1.47\text{–}1.58\ \mathrm{V}$。
- **$V_i$ 较大时。** 随着 $V_i$ 继续增大，$M_1$ 把节点 $a$ 拉低到 $V_{tn}=0.8\ \mathrm{V}$ 以下，$M_6$ 截止（$V_c=3\ \mathrm{V}$ 时在 $V_i>1.64\ \mathrm{V}$，$V_c=4\ \mathrm{V}$ 时在 $V_i>1.86\ \mathrm{V}$）。此时 $M_5$ 的电流只能全部经 $M_4$ 流入 $M_1$，输出电压由 $M_4$ 导通该电流所需电压决定：
  - **$V_c=3\ \mathrm{V}$。** 输出在 $V_i=1.61\ \mathrm{V}$ 附近（$M_6$ 趋于截止时）达到峰值 $4.84\ \mathrm{V}$ 后，$M_4$ 始终在低于 $317\ \mu\mathrm{A}$ 的电流下饱和。例如 $V_i=3\ \mathrm{V}$ 时，节点 $a$ 位于 $0.235\ \mathrm{V}$，对应 $V_{t4}=0.870\ \mathrm{V}$、$V_{GS4}-V_{t4}=1.90\ \mathrm{V}$，$M_4$ 饱和电流为 $\tfrac12(150\ \mu\mathrm{A/V^2})(1.90)^2=270\ \mu\mathrm{A}<317\ \mu\mathrm{A}$。因此 $M_5$ 处于线性区，输出仅缓慢降至 $V_i=3\ \mathrm{V}$ 时的 $4.37\ \mathrm{V}$（继续扫至 $V_i=5\ \mathrm{V}$ 时平滑降至 $4.12\ \mathrm{V}$，无新的工作区转换）。
  - **$V_c=4\ \mathrm{V}$。** 在 $V_i\approx1.746\ \mathrm{V}$ 处 $M_4$ 进入饱和区，因 $\lambda=0$ 输出陡升并将 $M_5$ 推入线性区，在 $V_i=1.78\ \mathrm{V}$ 附近达到峰值 $4.16\ \mathrm{V}$。随后 $V_a$ 继续下降使 $M_4$ 饱和电流增大，直至 $V_i\approx1.819\ \mathrm{V}$ 处 $I_{D4}+I_{D6}$ 重新达到 $317\ \mu\mathrm{A}$，$M_5$ 回到饱和区而 $M_4$ 陡降重回线性区。在 $V_i=3\ \mathrm{V}$ 处（$V_a=0.255\ \mathrm{V}$，$V_{GS4}-V_{t4}=2.87\ \mathrm{V}$），$M_4$ 在线性区只需 $V_{DS4}=0.868\ \mathrm{V}$ 即可通过全部 $317\ \mu\mathrm{A}$，输出回落至 $V_o=0.255+0.868=1.12\ \mathrm{V}$（扫至 $V_i=5\ \mathrm{V}$ 时平滑降至 $0.93\ \mathrm{V}$）。

该传输特性在工作点附近为同相放大，但在整个输入范围内明显非单调，$V_c=4\ \mathrm{V}$ 时尤为显著。
