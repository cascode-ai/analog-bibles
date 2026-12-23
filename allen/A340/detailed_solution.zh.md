# 详细步骤 - A340

在低频（忽略负载电容 $C_L$）、所有晶体管均工作在饱和区、忽略体效应（$g_{mb} = 0$）且 $g_m r_{ds} \gg 1$ 的条件下，将折叠式共源共栅的每一半看成驱动高输出电阻的跨导器：单侧增益幅值（从 $v_{in}$ 到单个输出端）为 $G_m R_{out}$，差模增益是它的两倍。输出电阻由共源共栅公式 $R \approx g_m r_{ds} R_S$ 作用于每个输出上下两侧的堆叠得到；短路跨导则取决于输入对信号电流在折叠节点处的分配。

### 第 1 步 — 半边电路

对差模输入 $v_{in}$，由对称性知 M1–M2 的公共源极（尾电流管 M3 漏极）为交流地，因此 M1 栅极输入 $v_{g1} = +v_{in}/2$，M2 栅极输入 $v_{g2} = -v_{in}/2$。M4–M11 的栅极接固定直流偏置电压（$V_{PB1}, V_{PB2}, V_{NB1}, V_{NB2}$），即交流地。左侧差模半电路包括：驱动折叠节点（M1 与 M4 的漏极、M6 的源极）的 M1，p 沟道共源共栅管 M6，反相输出节点 $v_{out}^-$，以及位于电流沉 M10 之上的 n 沟道共源共栅管 M8；右侧半电路（M2、M5、M7、M9、M11）完全对称，产生 $v_{out}^+ = -v_{out}^-$。

### 第 2 步 — 单侧输出电阻

从左侧输出端向上看入 M6 漏极：其源极是折叠节点，该节点对交流地的电阻为 $r_{ds4} \parallel r_{ds1} = r_{ds}/2$（M4 与 M1 的栅极和源极均为交流地）。利用共源共栅输出电阻关系 $R = r_{ds} + (1 + g_m r_{ds})R_S \approx g_m r_{ds} R_S$（$g_m r_{ds} \gg 1$）：

$$
R_{up} = r_{ds6} + (1 + g_{m6} r_{ds6})\frac{r_{ds}}{2} = \frac{1}{2} g_m r_{ds}^2 + \frac{3}{2} r_{ds} \approx \frac{g_m r_{ds}^2}{2} .
$$

向下看入 M8 漏极，其源极看到 $r_{ds10} = r_{ds}$：

$$
R_{dn} = r_{ds8} + (1 + g_{m8} r_{ds8}) r_{ds10} = g_m r_{ds}^2 + 2r_{ds} \approx g_m r_{ds}^2 .
$$

差模半电路的单端输出电阻（每个输出端对交流地）为

$$
R_{out} = R_{up} \parallel R_{dn} \approx \frac{(g_m r_{ds}^2/2)(g_m r_{ds}^2)}{3g_m r_{ds}^2/2} = \frac{g_m r_{ds}^2}{3} ,
$$

两个输出端之间经交流地串联，差分输出电阻为

$$
R_{out,d} = 2R_{out} \approx \frac{2}{3} g_m r_{ds}^2 .
$$

### 第 3 步 — 单侧跨导

当 $v_{g1} = +v_{in}/2$ 时，M1 从左侧折叠节点抽取（吸收）小信号电流 $i_1 = g_m v_{in}/2$。该电流既可由 $r_{ds4} \parallel r_{ds1} = r_{ds}/2$ 提供，也可由 M6 源极提供。当输出端对交流地短路时（定义短路跨导 $G_m$ 的条件），从 M6 源极看进去的电阻为 $1/(g_m + 1/r_{ds}) \approx 1/g_m \ll r_{ds}/2$，因此 $i_1$ 几乎全部从 M6 抽取，使 $I_6$ 减小 $g_m v_{in}/2$。于是流入 $-$ 输出端（M6/M8）的短路信号电流为 $i_{o-} \approx -g_m v_{in}/2$；对称地，流入 $+$ 输出端（M7/M9）的短路信号电流为 $i_{o+} \approx +g_m v_{in}/2$：

$$
i_{o\pm} \approx \pm\frac{g_m}{2} v_{in}, \qquad G_m = \left|\frac{i_{o\pm}}{v_{in}}\right| \approx \frac{g_m}{2} .
$$

### 第 4 步 — 差模电压增益

将短路输出电流乘以 $R_{out}$，得到两个输出端的电压变化：

$$
v_{out}^- = i_{o-} R_{out} \approx -\frac{g_m}{2}\,\frac{g_m r_{ds}^2}{3}\,v_{in} = -\frac{(g_m r_{ds})^2}{6} v_{in}, \qquad v_{out}^+ = i_{o+} R_{out} \approx +\frac{(g_m r_{ds})^2}{6} v_{in} ,
$$

因此差分输出 $v_{out} = v_{out}^+ - v_{out}^-$ 给出正的差模电压增益：

$$
A_{vd} = \frac{v_{out}}{v_{in}} = \frac{v_{out}^+ - v_{out}^-}{v_{in}} \approx \frac{(g_m r_{ds})^2}{3} .
$$

作为校验，对半电路作保留 $1/r_{ds}$ 项的精确节点分析（其中 $G_m = \frac{g_m}{2}\frac{g_m r_{ds}+1}{g_m r_{ds}+3}$，$R_{out} = \frac{(g_m r_{ds}+2)(g_m r_{ds}+3)}{3g_m r_{ds}+7}\,r_{ds}$），得

$$
A_{vd} = \frac{g_m r_{ds}(g_m r_{ds}+1)(g_m r_{ds}+2)}{3g_m r_{ds}+7} = \frac{(g_m r_{ds})^2}{3} + \frac{2g_m r_{ds}}{9} + \frac{4}{27} - \dots ,
$$

以及 $R_{out,d} = \frac{2(g_m r_{ds}+2)(g_m r_{ds}+3)}{3g_m r_{ds}+7}\,r_{ds} = \frac{2}{3} g_m r_{ds}^2 + \frac{16}{9} r_{ds} - \dots$；在 $g_m r_{ds} = 100$ 时，分别为 $A_{vd} = 0.336\,(g_m r_{ds})^2$ 与 $R_{out,d} = 0.684\,g_m r_{ds}^2$，验证了上述主项近似。

| 物理量 | 差分 | 每个输出 |
|---|---|---|
| 电压增益 | $(g_m r_{ds})^2/3$ | $\pm(g_m r_{ds})^2/6$ |
| 输出电阻 | $\tfrac{2}{3} g_m r_{ds}^2$ | $g_m r_{ds}^2/3$ |
