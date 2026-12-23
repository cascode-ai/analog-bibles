# 详细步骤 - G385

加在 $M_5$ 栅极上的小信号电压 $v_{cmc}$ 会调制尾电流；由电路对称性（$M_1 = M_2$、$M_3 = M_4$，且 $v_{ic} = 0$、$V_{\mathrm{BIAS}}$ 为恒定直流偏置），尾电流在左右两半之间平均分配，使两个输出同向等幅变化（$v_{o1} = v_{o2} = v_{oc}$）。因此它是纯共模激励，可用共模（CM）半边电路分析：半个 $M_5$（记为 $M_{5h}$）作为共源驱动管，其漏极电流经作为共栅（cascode）器件的 $M_1$ 送到由 $M_3$ 构成负载的输出节点。

### 第 1 步 — 小信号半边电路参数

所有晶体管均工作在有源区（饱和区），$|V_{ov}| = 0.1\ \mathrm{V}$，忽略体效应（$g_{mb} = 0$），故 $g_m = 2|I_D|/|V_{ov}|$、$r_o = |V_A|/|I_D|$。将 $M_5$ 拆分为两个相同的并联半管，每半管宽长比和电流减半（$W_{5h} = W_5/2$、$I_{D5h} = I_{D5}/2 = 50\ \mu\mathrm{A}$），过驱动电压不变：

$$
g_{m5h} = \frac{2I_{D5h}}{|V_{ov}|} = \frac{2(50\ \mu\mathrm{A})}{0.1\ \mathrm{V}} = 1\ \mathrm{mA/V}, \qquad
r_{o5h} = 2r_{o5} = 2\,\frac{V_{An}}{I_{D5}} = 2\,\frac{10\ \mathrm{V}}{100\ \mu\mathrm{A}} = 200\ \mathrm{k\Omega}.
$$

对于 $M_1$ 和 $M_3$（$I_{D1} = |I_{D3}| = 50\ \mu\mathrm{A}$）：

$$
g_{m1} = \frac{2(50\ \mu\mathrm{A})}{0.1\ \mathrm{V}} = 1\ \mathrm{mA/V}, \qquad
r_{o1} = \frac{V_{An}}{I_{D1}} = \frac{10\ \mathrm{V}}{50\ \mu\mathrm{A}} = 200\ \mathrm{k\Omega}, \qquad
r_{o3} = \frac{|V_{Ap}|}{|I_{D3}|} = \frac{20\ \mathrm{V}}{50\ \mu\mathrm{A}} = 400\ \mathrm{k\Omega}.
$$

由于 $v_{ic} = 0$，$M_1$ 的栅极为交流地。$M_3$ 的源极接 $V_{DD}$、栅极接直流偏置 $V_{\mathrm{BIAS}}$（均为交流地），故 $v_{gs3} = 0$，$M_3$ 仅等效为对交流地的负载电阻 $r_{o3}$。

### 第 2 步 — 输出电阻与共源共栅跨导

从 $M_1$ 漏极向下看（源极接退化电阻 $r_{o5h}$，且 $g_{mb1} = 0$），小信号电阻为

$$
R_{o(\mathrm{down})} = r_{o1}(1 + g_{m1}r_{o5h}) + r_{o5h} = (200\ \mathrm{k\Omega})(201) + 200\ \mathrm{k\Omega} = 40.4\ \mathrm{M\Omega}
$$

（通常可近似为 $g_{m1}r_{o1}r_{o5h} = 40\ \mathrm{M\Omega}$）。与 PMOS 负载 $r_{o3}$ 并联后，共模半边电路的总输出电阻为

$$
R_{\mathrm{out}} = R_{o(\mathrm{down})} \parallel r_{o3} = 40.4\ \mathrm{M\Omega} \parallel 400\ \mathrm{k\Omega} = \frac{20200}{51}\ \mathrm{k\Omega} \approx 396.1\ \mathrm{k\Omega}.
$$

为求精确的短路跨导 $G_m = -i_{o,\mathrm{sc}}/v_{cmc}$，将输出端交流短路（$v_{oc} = 0$）。此时从 $M_1$ 源极向上看的电阻为 $r_{o1}\parallel(1/g_{m1}) = r_{o1}/(1+g_{m1}r_{o1})$，因此电流 $g_{m5h}v_{cmc}$ 在 $r_{o5h}$ 与 $M_1$ 源极之间分流：

$$
G_m = g_{m5h}\,\frac{g_{m1} + 1/r_{o1}}{g_{m1} + 1/r_{o1} + 1/r_{o5h}}
    = g_{m5h}\,\frac{1 + g_{m1}r_{o1}}{1 + g_{m1}r_{o1} + r_{o1}/r_{o5h}}
    = (1\ \mathrm{mA/V})\,\frac{201}{202} \approx 0.9950\ \mathrm{mA/V}.
$$

由于 $1/g_{m1} = 1\ \mathrm{k\Omega} \ll r_{o5h} = 200\ \mathrm{k\Omega}$，几乎全部的 $g_{m5h}v_{cmc}$ 都向上流入 $M_1$，这说明标准共源共栅近似 $G_m \approx g_{m5h} = 1\ \mathrm{mA/V}$ 高度成立。

### 第 3 步 — 共模控制增益（近似解与精确 KCL 验证）

采用标准共源共栅近似 $G_m \approx g_{m5h}$：

$$
a_{cmc} = \frac{v_{oc}}{v_{cmc}} \approx -g_{m5h}\left(R_{o(\mathrm{down})} \parallel r_{o3}\right) = -(1\ \mathrm{mA/V})(396.1\ \mathrm{k\Omega}) \approx -396.
$$

代入精确的 $G_m$ 与 $R_{\mathrm{out}}$，可得半边电路的精确小信号增益：

$$
a_{cmc} = -G_m R_{\mathrm{out}}
        = -\frac{g_{m5h} r_{o3} r_{o5h}(1 + g_{m1}r_{o1})}{g_{m1}r_{o1}r_{o5h} + r_{o1} + r_{o3} + r_{o5h}}
        = -\frac{6700}{17} \approx -394.1 \approx -394.
$$

也可直接列节点方程验证：设尾节点小信号电压为 $v_s$。在 $v_{oc}$ 节点列 KCL 得 $i_{d1} = -v_{oc}/r_{o3} = -g_{m1}v_s + (v_{oc} - v_s)/r_{o1}$，于是

$$
v_s = \frac{1/r_{o1} + 1/r_{o3}}{g_{m1} + 1/r_{o1}}\,v_{oc} = \frac{5\ \mu\mathrm{S} + 2.5\ \mu\mathrm{S}}{1005\ \mu\mathrm{S}}\,v_{oc} = \frac{1}{134}\,v_{oc}.
$$

代入半边电路尾节点 KCL（$g_{m5h}v_{cmc} + v_s/r_{o5h} + v_{oc}/r_{o3} = 0$），即得

$$
a_{cmc} = -\frac{g_{m5h}}{\dfrac{1}{r_{o3}} + \dfrac{1}{134\,r_{o5h}}} = -\frac{6700}{17} \approx -394.1.
$$

最后，由于 $R_{o(\mathrm{down})} = 40.4\ \mathrm{M\Omega} \gg r_{o3} = 400\ \mathrm{k\Omega}$，直接忽略 $R_{o(\mathrm{down})}$ 即可得到简单估算：

$$
a_{cmc} \approx -g_{m5h}r_{o3} = -g_{m5}(r_{o3}\parallel r_{o4}) = -400.
$$

上述三种结果彼此相差不到 $1.5\%$。

### 第 4 步 — 符号与物理解释

增益为负：提高 $V_{cmc}$ 使尾电流 $I_{D5}$ 增大，$M_1$ 和 $M_2$ 都从各自的 PMOS 负载 $M_3$、$M_4$ 吸取更多电流，从而把两个输出都拉低。其幅值高达约 $394$–$400$，是因为 $M_1$ 起到共源共栅屏蔽作用，将输出节点与 $r_{o5}$ 隔离开来；正是这一大增益，使驱动 $V_{cmc}$ 的共模反馈环路能够将输出共模电平稳定住。
