# R316 详细解答

### 1. 建立差分半电路并计算偏置

由差分对称性，尾节点为小信号交流地。定义差分输入为 $V_{in,\mathrm{diff}} = V_{G1} - V_{G2} = 2v_1$，差分输出为 $V_{out,\mathrm{diff}} = V_{out1} - V_{out2} = 2V_{out}$。在左半电路中，理想电压源以 $v_1 = V_{in,\mathrm{diff}}/2$ 驱动 $M_1$ 的栅极；其漏极节点 X 连接二极管连接的 PMOS $M_3$ 与镜像管 $M_5$ 的栅极。在输出节点 Y（电压为 $V_{out} = V_{out1}$），实现 $R_D$ 的 NFET $D$ 按二极管连接，栅漏直连 Y、源极和衬底接地。由反对称性，差分传递函数与半电路电压比相等：$H(s) = V_{out,\mathrm{diff}}/V_{in,\mathrm{diff}} = V_{out}/v_1$。

按忽略沟道长度调制的标称饱和电流，$I_1 = I_3 = I_{SS}/2 = 50\ \mu\mathrm{A}$，$I_5 = I_D = K I_3 = 100\ \mu\mathrm{A}$。题给尺寸均为有效值。由 $C_{ox} = \varepsilon_{ox}/t_{ox} \simeq 3.84\ \mathrm{fF/\mu m^2}$ 与表 2.1 迁移率得 $\mu_n C_{ox} \simeq 134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox} \simeq 38.4\ \mu\mathrm{A/V^2}$。平方律模型给出

$$
V_{OV} = \sqrt{\frac{2I}{\mu C_{ox}(W/L)}}, \qquad
g_m = \frac{2I}{V_{OV}}.
$$

对 $M_1$，$g_{m1} = \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(50\ \mu\mathrm{A})} \simeq 1.16\ \mathrm{mS}$。同法得 $g_{m3} \simeq 0.277\ \mathrm{mS}$、$g_{m5} = K g_{m3} \simeq 0.554\ \mathrm{mS}$、$g_{mD} \simeq 1.64\ \mathrm{mS}$。两节点均由二极管连接的跨导电导主导：被忽略的 $\lambda I$ 输出电导在 X、Y 两处合计分别仅约 $15\ \mu\mathrm{S}$ 与 $30\ \mu\mathrm{S}$，远小于 $g_{m3} \simeq 277\ \mu\mathrm{S}$ 与 $g_{mD} \simeq 1640\ \mu\mathrm{S}$，故 $R_D \simeq 1/g_{mD} \simeq 610\ \Omega$。

### 2. 汇总节点电容

由两只二极管连接器件的静态偏置得 $V_X = V_{DD} - |V_{TP}| - V_{OV3} \simeq 1.84\ \mathrm{V}$，$V_Y = V_{TN} + V_{OV,D} \simeq 0.822\ \mathrm{V}$。二极管连接器件导通时必处于饱和区，镜像输出管满足 $V_{SD5} = 3 - 0.822 = 2.178\ \mathrm{V} > V_{OV5} \simeq 0.361\ \mathrm{V}$；对 $M_1$ 采用题设饱和条件，要求其直流源电压留出至少 $V_{OV1} \simeq 0.086\ \mathrm{V}$ 的漏源裕量。

尽管外接负载电容 $C_L = 0$，器件本征电容仍加载在节点 X 和 Y 上。饱和区取 $C_{GS} \simeq \tfrac{2}{3}C_{ox}WL + C_{ov}W$、$C_{GD} \simeq C_{ov}W$，其中 $C_{ov}$ 取表 2.1 的单位宽度 $C_{GDO}$（假设源、漏交叠对称）。以 PMOS $M_3$（$W_3 = 10\ \mu\mathrm{m}$、$L = 0.5\ \mu\mathrm{m}$、$C_{GDO,p} = 0.3\ \mathrm{fF/\mu m}$）和 $M_5$（$W_5 = 20\ \mu\mathrm{m}$）为代表代入：

$$
C_{GS3} \simeq \frac{2}{3}(3.835\ \mathrm{fF/\mu m^2})(10\ \mu\mathrm{m})(0.5\ \mu\mathrm{m}) + (0.3\ \mathrm{fF/\mu m})(10\ \mu\mathrm{m}) = 12.78 + 3.00 = 15.78\ \mathrm{fF},
$$

且 $C_{GD5} = (0.3\ \mathrm{fF/\mu m})(20\ \mu\mathrm{m}) = 6.00\ \mathrm{fF}$。

为估算漏体结电容，取有效漏扩散区长度 $E = 1.5\ \mu\mathrm{m}$，对应面积 $A_D = W E$、周长 $P_D = 2(W + E)$。结反偏电压为 $V_R$ 时，

$$
C_{DB} = \frac{C_j A_D}{(1 + V_R/P_B)^{M_J}} + \frac{C_{jsw} P_D}{(1 + V_R/P_B)^{M_{JSW}}}.
$$

对 $M_1$，$V_R = V_X \simeq 1.84\ \mathrm{V}$、$A_D = 75\ \mu\mathrm{m^2}$、$P_D = 103\ \mu\mathrm{m}$。以 fF 计，底板项为 $0.56(75)/(1 + 1.84/0.9)^{0.45}$，侧壁项为 $0.0035(103)/(1 + 1.84/0.9)^{0.2}$，合计 $25.74\ \mathrm{fF}$。按 PMOS $n$ 阱接 $V_{DD}$、NFET 衬底接地，对其余各管同法计算得：

| 器件 | $V_R$（V） | $C_{DB}$（fF） | 相关栅电容（fF） |
|---|---:|---:|---|
| $M_1$ | 1.84 | 25.74 | $C_{GD1}=20.00$ |
| $M_3$ | 1.16 | 9.37 | $C_{GS3}=15.78$ |
| $M_5$ | 2.18 | 15.34 | $C_{GS5}=31.57$，$C_{GD5}=6.00$ |
| $D$ | 0.822 | 31.68 | $C_{GS,D}=83.92$ |

二极管连接器件 $M_3$ 和 $D$ 的栅漏电容被短接。令 $C_{Xg}$、$C_{Yg}$ 分别为 X、Y 处不含跨节点电容 $C_{GD5}$ 的自电容项（$C_{GD1}$ 既贡献 X 的自电容项，又将驱动栅极信号前馈至 X）：

$$
\begin{aligned}
C_{Xg} &= C_{GS3} + C_{GS5} + C_{DB3} + C_{DB1} + C_{GD1} \simeq 102.47\ \mathrm{fF}, \\
C_{Yg} &= C_{DB5} + C_{GS,D} + C_{DB,D} \simeq 130.94\ \mathrm{fF}.
\end{aligned}
$$

### 3. 求极点和零点

小信号半电路与下图中的节点和元件符号完全一致（$v_1$、$V_X$、$V_{out}$、$C_{GD1}$、$C_{GD5}$、$C_{Xg}$ 与 $C_{Yg}$）：

<!-- diagram: diagram-01.cir -->

令两节点总自电容 $C_X = C_{Xg} + C_{GD5} \simeq 108.47\ \mathrm{fF}$、$C_Y = C_{Yg} + C_{GD5} \simeq 136.94\ \mathrm{fF}$。在节点 X 与输出节点 Y（$V_{out}$）列写 KCL 方程：

$$
\begin{aligned}
(g_{m3} + sC_X)V_X - sC_{GD5}V_{out} &= (sC_{GD1} - g_{m1})v_1, \\
(g_{m5} - sC_{GD5})V_X + (g_{mD} + sC_Y)V_{out} &= 0.
\end{aligned}
$$

消去 $V_X$ 得传递函数

$$
H(s) = \frac{V_{out,\mathrm{diff}}}{V_{in,\mathrm{diff}}} = \frac{V_{out}}{v_1} = \frac{(g_{m1} - sC_{GD1})(g_{m5} - sC_{GD5})}{D(s)},
$$

其中

$$
D(s) = (g_{m3} + sC_X)(g_{mD} + sC_Y) + sC_{GD5}(g_{m5} - sC_{GD5}) = (C_X C_Y - C_{GD5}^2)s^2 + (g_{m3}C_Y + g_{mD}C_X + g_{m5}C_{GD5})s + g_{m3}g_{mD}.
$$

代入 $C_X = 108.47\ \mathrm{fF}$、$C_Y = 136.94\ \mathrm{fF}$ 和 $C_{GD5} = 6.00\ \mathrm{fF}$，得 $s^2$、$s$ 与常数项系数分别约为 $1.482\times 10^{-26}\ \mathrm{F^2}$、$2.190\times 10^{-16}\ \mathrm{S\cdot F}$ 和 $4.538\times 10^{-7}\ \mathrm{S^2}$。两根约为 $s_{p1} \approx -2.49\times 10^9\ \mathrm{rad/s}$（$0.40\ \mathrm{GHz}$）和 $s_{p2} \approx -1.23\times 10^{10}\ \mathrm{rad/s}$（$1.96\ \mathrm{GHz}$）。镜像节点 X 处的小信号电阻较大（$1/g_{m3} \simeq 3.61\ \mathrm{k\Omega}$），因此决定主极点。若改用零偏结电容，同法得 $0.33\ \mathrm{GHz}$ 和 $1.66\ \mathrm{GHz}$，说明扩散几何与反偏会影响极点估算。由于输入端由理想电压源驱动，不存在独立的输入节点极点。

分子两项分别给出两个正实数（右半平面）零点：

$$
s_{z1} = +\frac{g_{m1}}{C_{GD1}} \approx +5.79\times 10^{10}\ \mathrm{rad/s}\ (9.22\ \mathrm{GHz}), \qquad
s_{z2} = +\frac{g_{m5}}{C_{GD5}} \approx +9.23\times 10^{10}\ \mathrm{rad/s}\ (14.7\ \mathrm{GHz}).
$$

在每个零点处，经 $C_{GD1}$ 或 $C_{GD5}$ 的直接电容前馈电流在正实数 $s$ 处抵消相应跨导电流。直流（$s = 0$）时传递函数退化为 $H(0) = g_{m1}g_{m5}/(g_{m3}g_{mD}) = g_{m1}K R_D \simeq +1.41$。
