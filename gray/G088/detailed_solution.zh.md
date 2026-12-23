# 详细步骤 - G088

该电路是每个支路都加入共源共栅管（cascode）的有源负载差分对，因此空载小信号电压增益仍具有诺顿形式 $v_o/v_i = G_m R_o$。共源共栅管将信号电流直接向上传递，共源共栅电流镜 $M_5$–$M_8$ 以近似为 1 的增益（误差为 $(g_{mp}r_{op})^{-2}$ 量级）将左支路电流复制到输出端，故 $G_m \approx g_{m1}$。输出电阻变为向下看进 $M_4$ 与向上看进 $M_6$ 两个共源共栅电阻的并联，两者均为 $g_mr_o^2$ 量级。

### 第 1 步 — 直流工作点、饱和区检验与小信号参数

在平衡静态偏置（$V_I = 0$，$V_O = V_{D5}$）及理想尾电流源 $I_{TAIL} = 100\ \mu\mathrm{A}$ 下，八个晶体管均流过 $I_D = I_{TAIL}/2 = 50\ \mu\mathrm{A}$。因 $X_d = 0$，有效沟道长度固定为 $L_{\text{eff},n} = 0.76\ \mu\mathrm{m}$ 和 $L_{\text{eff},p} = 0.64\ \mu\mathrm{m}$。由饱和区平方律模型（采用题给参数 $k'_n = 127\ \mu\mathrm{A/V^2}$、$k'_p = 57.6\ \mu\mathrm{A/V^2}$、$\lambda_n = 0.105\ \mathrm{V^{-1}}$、$\lambda_p = 0.0625\ \mathrm{V^{-1}}$，并保留未舍入中间值），

$$
V_{ov} = \sqrt{\frac{2I_D}{k'(W/L_{\text{eff}})}}, \qquad g_m = \sqrt{2k'\frac{W}{L_{\text{eff}}}I_D}, \qquad r_o = \frac{1}{\lambda I_D}:
$$

| 晶体管组 | $W/L_{\text{eff}}$ | $V_{ov}$ (V) | $g_m$ (mA/V) | $r_o$ (kΩ) | $g_mr_o$ |
|---|---|---|---|---|---|
| n 沟道 $M_1$–$M_4$ | $50/0.76 = 65.79$ | 0.109 | 0.914 | 190.5 | 174.1 |
| p 沟道 $M_5$–$M_8$ | $100/0.64 = 156.25$ | 0.105 | 0.949 | 320.0 | 303.6 |

**饱和区检验**：已知 $V_{tn} = 0.7\ \mathrm{V}$、$V_{ov,n} = 0.109\ \mathrm{V}$，故 $M_3$、$M_4$ 所需栅源电压为 $V_{GS3} = V_{GS4} = 0.809\ \mathrm{V}$。由于 1.3 V 电池将其栅极保持在比共源节点高 1.3 V 的电位，

$$
V_{DS1} = V_{DS2} = 1.3\ \mathrm{V} - V_{GS3} = 1.3 - 0.809 = 0.491\ \mathrm{V} > V_{ov,n} = 0.109\ \mathrm{V},
$$

因此 $M_1$、$M_2$ 处于饱和区。在 p 沟道一侧，$M_7$、$M_5$ 均为二极管连接，满足 $V_{SD7} = V_{SD5} = |V_{tp}| + V_{ov,p} = 0.805\ \mathrm{V} > V_{ov,p}$；$M_5$、$M_6$ 匹配使 $V_{SD8} = V_{SD7} = 0.805\ \mathrm{V} > V_{ov,p}$；在平衡输出 $V_O = V_{D5} = V_{\text{SUP}} - 1.61\ \mathrm{V}$ 下，只要满足 $V_{\text{SUP}} - V_I \ge 1.40\ \mathrm{V}$，$M_6$、$M_3$、$M_4$ 也均工作在饱和区。

*（注：若由括号中的物理参数直接计算未舍入值 $k'_n = \mu_n\varepsilon_{ox}/t_{ox} = 126.6\ \mu\mathrm{A/V^2}$、$k'_p = 57.55\ \mu\mathrm{A/V^2}$ 及 $\lambda_n = 0.08/0.76 = 0.1053\ \mathrm{V^{-1}}$，则 $g_{mn} = 0.913\ \mathrm{mA/V}$、$r_{on} = 190.0\ \mathrm{k\Omega}$、$g_{mn}r_{on} = 173.4$，$g_{mp} = 0.948\ \mathrm{mA/V}$、$r_{op} = 320.0\ \mathrm{k\Omega}$、$g_{mp}r_{op} = 303.5$，最终结果差异小于 0.6%。）*

### 第 2 步 — 1.3 V 电池的影响与向下看进 $M_4$ 的电阻

在 [图 1] 中，输入信号 $v_i$ 单端加在 $M_1$ 栅极上（$M_2$ 栅极接地），且单端有源负载输出使电路左右不对称。因此共源尾节点 $v_s$ 并**不是**交流地：即使输出短路（$v_o = 0$），也有 $v_s \approx +v_i/2$；当输出空载（或在求 $R_o$ 时向输出施加测试电压 $v_t$）时，$v_s$ 还会经 $r_{o2}$ 进一步浮动。因 1.3 V 理想电池接在尾节点与 $M_3$、$M_4$ 栅极之间，小信号下有 $v_{g3} = v_{g4} = v_s$。

尽管如此，电池耦合对 $R_o$ 与 $v_o/v_i$ 具有**严格为零**的影响。因为尾电流源理想，尾节点 KCL 强制 $i_{d1} + i_{d2} = 0$，再由 MOS 栅电流为零得 $i_{d3} = i_{d1} = -i_{d2} = -i_{d4} \equiv i_{\text{diff}}$。在 NMOS 管两两匹配（参数 $g_{mn}$、$g_{on} = 1/r_{on}$）且忽略体效应的条件下，将 $(M_1, M_2)$ 与 $(M_3, M_4)$ 的小信号漏极电流方程分别相减，即可把 $v_s$ 与 $v_{g34}$ 恒等消去：

$$
2i_{\text{diff}} = i_{d1} - i_{d2} = g_{mn}v_i + g_{on}(v_{d1} - v_{d2}),
$$

$$
2i_{\text{diff}} = i_{d3} - i_{d4} = -(g_{mn} + g_{on})(v_{d1} - v_{d2}) + g_{on}(v_{d3} - v_o).
$$

消去 $v_{d1} - v_{d2}$ 即得 NMOS 四管组的精确关系式，完全不含 $v_s$ 与 $v_{g34}$：

$$
i_{\text{diff}} = \frac{g_{mn}(g_{mn} + g_{on})}{2(g_{mn} + 2g_{on})}v_i + \frac{g_{on}^2}{2(g_{mn} + 2g_{on})}(v_{d3} - v_o).
$$

求下半支路对 $R_o$ 的贡献时，令 $v_i = 0$ 并在输出施加测试电压 $v_o$（节点 $d_3$ 位于电流镜低阻二极管侧，故 $v_{d3} \ll v_o$）。向下流入 $M_4$ 的测试电流为

$$
i_{d4} = -i_{\text{diff}} \approx \frac{g_{on}^2}{2(g_{mn} + 2g_{on})}v_o = \frac{v_o}{2\bigl[r_{o4}(1 + g_{m4}r_{o2}) + r_{o2}\bigr]}.
$$

分母中的因子 2 反映了 $M_2$ 源极向 $M_1$ 看进去的阻抗为 $1/g_{m1}$，使单独向下看进 $M_4$ 的电阻加倍。然而，大小相等、方向相反的电流 $i_{d3} = i_{\text{diff}} = -i_{d4}$ 从 PMOS 共源共栅电流镜 $M_5$–$M_8$ 的二极管侧流出，经电流镜以增益 $\alpha_m \approx 1$ 复制到 $M_6$，又从输出节点吸出另一份同样大小的电流 $i_{d4}$（与不加共源共栅的有源负载级相同）。两份电流相加为 $2i_{d4}$，正好抵消因子 2，因此下半支路的等效输出电阻为

$$
R_{\text{down}} \approx r_{o4}(1 + g_{m4}r_{o2}) + r_{o2} = (190.5\ \mathrm{k\Omega})(1 + 174.1) + 190.5\ \mathrm{k\Omega} = 33.5\ \mathrm{M\Omega}.
$$

*（若采用未舍入物理常数 $g_{mn} = 0.913\ \mathrm{mA/V}$、$r_{on} = 190.0\ \mathrm{k\Omega}$，得 $R_{\text{down}} = 33.3\ \mathrm{M\Omega}$。）*

### 第 3 步 — 向上看进 $M_6$ 的电阻

当电流镜输入电流固定（$i_{d3} = 0$）时，二极管连接的 $M_7$ 与 $M_5$ 将 $M_8$、$M_6$ 的栅极钳位在交流地，故 $M_8$ 向共栅管 $M_6$ 的源极呈现负反馈电阻 $r_{o8}$：

$$
R_{\text{up}} \approx r_{o6}(1 + g_{m6}r_{o8}) + r_{o8} = (320.0\ \mathrm{k\Omega})(1 + 303.6) + 320.0\ \mathrm{k\Omega} = 97.8\ \mathrm{M\Omega}.
$$

*（若采用未舍入物理常数 $g_{mp} = 0.948\ \mathrm{mA/V}$、$r_{op} = 320.0\ \mathrm{k\Omega}$，得 $R_{\text{up}} = 97.7\ \mathrm{M\Omega}$。）*

### 第 4 步 — 输出电阻、电压增益与完整节点验证

将上下两部分电阻并联（代入未舍入中间值 $R_{\text{down}} = 33.54\ \mathrm{M\Omega}$ 与 $R_{\text{up}} = 97.79\ \mathrm{M\Omega}$）：

$$
R_o = R_{\text{down}}\,\|\,R_{\text{up}} = \frac{(33.54\ \mathrm{M\Omega})(97.79\ \mathrm{M\Omega})}{33.54\ \mathrm{M\Omega} + 97.79\ \mathrm{M\Omega}} = 24.98\ \mathrm{M\Omega} \approx 25\ \mathrm{M\Omega}.
$$

输出短路（$v_o = 0$）时，$M_1$ 栅极上的正向 $v_i$ 产生 $i_{d1} = i_{d3} \approx +g_{m1}v_i/2$，经 $M_5$–$M_8$ 镜像后由 $M_6$ 向输出节点注入 $+g_{m1}v_i/2$；与此同时 $i_{d2} = i_{d4} \approx -g_{m1}v_i/2$，即 $M_4$ 从 $v_o$ 少吸出 $g_{m1}v_i/2$ 的电流。因此流向短路负载的总短路输出电流为 $i_{o,\text{sc}} \approx +g_{m1}v_i$，相对 $M_1$ 栅极为同相增益：

$$
\frac{v_o}{v_i} \approx g_{m1}R_o = (0.914\ \mathrm{mA/V})(24.98\ \mathrm{M\Omega}) = +2.28\times10^4 \approx +2.3\times10^4.
$$

**完整节点验证**：对全部七个小信号节点联立求解（计入 $v_{g3} = v_{g4} = v_s$、有限电流镜增益 $\alpha_m = \frac{g_{mp}(g_{mp}+3g_{op})}{(g_{mp}+g_{op})(g_{mp}+2g_{op})} = 1 - 2.15\times10^{-5}$ 以及 $v_{d3} = -2i_{\text{diff}}/(g_{mp}+g_{op})$），得 $R_o = 24.98\ \mathrm{M\Omega}$ 以及

$$
G_m \approx g_{m1}\frac{g_{mn} + g_{on}}{g_{mn} + 2g_{on}} = g_{m1}\!\left(1 - \frac{1}{g_{mn}r_{on} + 2}\right) = 0.909\ \mathrm{mA/V}, \qquad \frac{v_o}{v_i} = G_m R_o = +2.27\times10^4,
$$

受 $r_{o1,2}$ 有限电阻分流的影响，比 $g_{m1}R_o$ 略低 0.57%。（若采用未舍入 $\mu C_{ox}$ 与 $\lambda_n = 0.08/0.76$，完整节点解为 $R_o = 24.85\ \mathrm{M\Omega} \approx 24.9\ \mathrm{M\Omega}$、$v_o/v_i = +2.26\times10^4$。）与不加共源共栅的 MOS 有源负载级（$R_o = r_{on}\|r_{op} \approx 119\ \mathrm{k\Omega}$，$v_o/v_i \approx 109$）相比，共源共栅将每一支路的电阻都乘以了各自的本征增益 $g_mr_o$，使输出电阻与电压增益均提高了约 200 倍。
