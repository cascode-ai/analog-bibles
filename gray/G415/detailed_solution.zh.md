# 详细步骤 - G415

由于电路左右对称，在 $M_5$ 栅极施加共模控制（CMC）信号时两个输出同向等幅变化，因此可在 $v_{ic} = 0$ 且所有晶体管均处于饱和区的条件下采用共模半边电路（CM half circuit）分析。半个 $M_5$ 将 $v_{cmc}$ 转换为向下的增量漏极电流，经共栅级 $M_1$ 从二极管连接的 $M_3$ 抽取电流；信号经 PMOS 电流镜 $M_3$–$M_8$ 传递至输出节点 $V_{o2}$（另一侧经 $M_2$、$M_4$、$M_6$ 传递至 $V_{o1}$ 完全相同）。CMC 增益等于输出短路跨导乘以输出节点电阻。

### 第 1 步 — 静态电流与小信号参数

尾电流管 $M_5$ 的静态电流 $I_{D5} = 200\ \mu\mathrm{A}$ 在左右两半电路中平分（每侧 $100\ \mu\mathrm{A}$）。由于 $M_3$、$M_4$、$M_6$、$M_8$ 为相同的 1:1 电流镜器件，共模半边电路中每个器件均在 $|V_{ov}| = 0.2\ \mathrm{V}$ 下流过 $I_D = 100\ \mu\mathrm{A}$（且 $\gamma = 0 \implies g_{mb} = 0$）。由 $g_m = 2|I_D|/|V_{ov}|$ 与 $r_o = |V_A|/|I_D|$，半个尾管 $M_{5h}$ 的参数为

$$
g_{m5h} = \frac{g_{m5}}{2} = \frac{1}{2}\cdot\frac{2(200\ \mu\mathrm{A})}{0.2\ \mathrm{V}} = 1\ \mathrm{mA/V}, \qquad
r_{o5h} = 2r_{o5} = 2\cdot\frac{10\ \mathrm{V}}{200\ \mu\mathrm{A}} = 100\ \mathrm{k\Omega}.
$$

半边电路中其余器件均流过 $100\ \mu\mathrm{A}$：

$$
g_{m1} = g_{m3} = g_{m8} = 1\ \mathrm{mA/V}, \qquad
r_{o1} = r_{o9} = 100\ \mathrm{k\Omega}, \qquad
r_{o3} = r_{o8} = 200\ \mathrm{k\Omega},
$$

由对称性，另一侧同样有 $g_{m2} = g_{m4} = g_{m6} = 1\ \mathrm{mA/V}$、$r_{o2} = r_{o7} = 100\ \mathrm{k\Omega}$ 及 $r_{o4} = r_{o6} = 200\ \mathrm{k\Omega}$。

### 第 2 步 — 从 $v_{cmc}$ 到输出的电流通路

当 $v_{ic} = 0$ 时，$M_1$ 的栅极为交流地，$M_1$ 作为共栅级工作，其漏极负载为二极管连接的 $M_3$，节点电阻 $R_{L1} = (1/g_{m3})\parallel r_{o3} = 1\ \mathrm{k\Omega}\parallel 200\ \mathrm{k\Omega} = 0.995\ \mathrm{k\Omega}$。在 $g_{mb1} = 0$ 条件下，从 $M_1$ 源极看进去的精确输入电阻为

$$
R_{\mathrm{in}1} = \frac{r_{o1} + R_{L1}}{1 + g_{m1}r_{o1}} = \frac{100\ \mathrm{k\Omega} + 0.995\ \mathrm{k\Omega}}{1 + 100} = 1.000\ \mathrm{k\Omega} \approx \frac{1}{g_{m1}}.
$$

半个尾管 $M_{5h}$ 向下抽取的增量电流 $g_{m5h}v_{cmc}$ 在 $r_{o5h}$ 与 $R_{\mathrm{in}1}$ 之间分流，流过 $M_1$ 的比例为

$$
\frac{i_{d1}}{g_{m5h}v_{cmc}} = \frac{r_{o5h}}{r_{o5h} + R_{\mathrm{in}1}} \approx \frac{r_{o5h}}{r_{o5h} + 1/g_{m1}} = \frac{100\ \mathrm{k\Omega}}{101\ \mathrm{k\Omega}} = 0.990.
$$

低频下 $M_1$ 无栅极和衬底电流，因此全部 $i_{d1}$ 均从二极管连接的 $M_3$ 抽取，使 $v_{g3} = v_{g8}$ 降低 $i_{d1}/(g_{m3} + 1/r_{o3})$，从而使 $M_8$ 向输出节点 $V_{o2}$ 注入短路输出电流

$$
i_{o8,\mathrm{sc}} = -g_{m8}v_{g8} = \frac{g_{m8}}{g_{m3} + 1/r_{o3}}\,i_{d1} = \frac{1\ \mathrm{mA/V}}{1\ \mathrm{mA/V} + 0.005\ \mathrm{mA/V}}\,i_{d1} = 0.995\,i_{d1}
$$

（理想情况下为 $1:1$）。另一侧经 $M_2$、$M_4$ 与 $M_6$ 向 $V_{o1}$ 注入电流的过程完全相同。

### 第 3 步 — 输出节点电阻与 CMC 增益

$M_7$ 和 $M_9$ 的栅极接固定偏置电压（交流地），因此输出节点 $V_{o2}$ 仅看到 $M_8$ 与 $M_9$ 漏极输出电阻的并联（$V_{o1}$ 侧同样为 $r_{o6}\parallel r_{o7}$）：

$$
R = r_{o8}\parallel r_{o9} = r_{o6}\parallel r_{o7} = 200\ \mathrm{k\Omega}\parallel 100\ \mathrm{k\Omega} = 66.7\ \mathrm{k\Omega}.
$$

升高 $v_{cmc}$ 会增大镜像后推入两个输出节点的 PMOS 电流，使 $v_{o1} = v_{o2} = v_{oc}$ 升高，因此增益为正。在一阶理想电流镜、忽略尾电阻分流的近似下：

$$
a_{cmc} = \frac{v_{oc}}{v_{cmc}} \approx +g_{m5h}R = +(1\ \mathrm{mA/V})(66.7\ \mathrm{k\Omega}) = +66.7.
$$

以未舍入中间值计入第 2 步的分流比（$0.9901$）与电流镜传输比（$0.9950$），得精确小信号增益为：

$$
a_{cmc} = +g_{m5h}\left(\frac{r_{o5h}}{r_{o5h} + R_{\mathrm{in}1}}\right)\left(\frac{g_{m8}}{g_{m3} + 1/r_{o3}}\right)(r_{o8}\parallel r_{o9}) = +65.7 \approx +66.
$$
