# 详细步骤 - A097

假设 $V_{REF}$ 端没有外接负载电流，且电源电压足以使两个增强型晶体管同时导通（$V_{DD} > V_{TN} + |V_{TP}|$），则两个二极管连接的器件均工作在饱和区并流过相同的漏极电流。令二者的平方律饱和电流相等，将 $V_{REF}$ 解为 $V_{DD}$ 的线性函数，对 $V_{DD}$ 求偏导，再构成归一化灵敏度。

### 第 1 步 — 工作区判断与电流相等

在 [图 1] 中，M1 为 n 沟道 MOSFET，栅极和漏极接 $V_{REF}$，源极和衬底接地（$V_{BS1} = 0$），因此 $V_{GS1} = V_{DS1} = V_{REF}$；M2 为 p 沟道 MOSFET，栅极和漏极接 $V_{REF}$，源极和衬底接 $V_{DD}$（$V_{SB2} = 0$），因此 $V_{SG2} = V_{SD2} = V_{DD} - V_{REF}$。由于两个晶体管的源极均与各自衬底相连，均无体效应。

对于增强型器件（$V_{TN} > 0$、$|V_{TP}| > 0$），两者同时导通需要 $V_{GS1} > V_{TN}$ 且 $V_{SG2} > |V_{TP}|$，即要求 $V_{DD} > V_{TN} + |V_{TP}|$。只要导通，二极管连接就会自动保证二者处于饱和区：

$$
V_{DS1} = V_{GS1} > V_{GS1} - V_{TN}, \qquad V_{SD2} = V_{SG2} > V_{SG2} - |V_{TP}|.
$$

采用平方律模型并忽略沟道长度调制（$\lambda = 0$），两管的漏极电流为

$$
I_{D1} = \frac{\beta_N}{2}\big(V_{GS1} - V_{TN}\big)^2 = \frac{\beta_N}{2}\big(V_{REF} - V_{TN}\big)^2, \qquad
I_{D2} = \frac{\beta_P}{2}\big(V_{SG2} - |V_{TP}|\big)^2 = \frac{\beta_P}{2}\big(V_{DD} - V_{REF} - |V_{TP}|\big)^2,
$$

其中 $\beta_N = K_N'(W/L)_1$、$\beta_P = K_P'(W/L)_2$。由于 $V_{REF}$ 节点不向外输出负载电流，有 $I_{D1} = I_{D2}$：

$$
\frac{\beta_N}{2}\big(V_{REF}-V_{TN}\big)^2=\frac{\beta_P}{2}\big(V_{DD}-V_{REF}-|V_{TP}|\big)^2 .
$$

### 第 2 步 — 解出 $V_{REF}$

当 $V_{DD} > V_{TN} + |V_{TP}|$ 时，两个过驱动电压 $V_{REF} - V_{TN}$ 和 $V_{DD} - V_{REF} - |V_{TP}|$ 均为正，两边取正平方根得

$$
\sqrt{\beta_N}\big(V_{REF}-V_{TN}\big)=\sqrt{\beta_P}\big(V_{DD}-V_{REF}-|V_{TP}|\big).
$$

合并含 $V_{REF}$ 的项，得

$$
\big(\sqrt{\beta_N}+\sqrt{\beta_P}\big)V_{REF}=\sqrt{\beta_P}\,(V_{DD}-|V_{TP}|)+\sqrt{\beta_N}\,V_{TN},
$$

$$
V_{REF}=\frac{\sqrt{\beta_P}\,(V_{DD}-|V_{TP}|)+\sqrt{\beta_N}\,V_{TN}}{\sqrt{\beta_N}+\sqrt{\beta_P}} .
$$

作为自洽性检验，代回可得两个过驱动电压为

$$
V_{REF} - V_{TN} = \frac{\sqrt{\beta_P}}{\sqrt{\beta_N}+\sqrt{\beta_P}}\big(V_{DD}-V_{TN}-|V_{TP}|\big), \qquad
V_{DD} - V_{REF} - |V_{TP}| = \frac{\sqrt{\beta_N}}{\sqrt{\beta_N}+\sqrt{\beta_P}}\big(V_{DD}-V_{TN}-|V_{TP}|\big),
$$

可见两者严格为正当且仅当 $V_{DD} > V_{TN} + |V_{TP}|$。

### 第 3 步 — 灵敏度

$V_{REF}$ 是 $V_{DD}$ 的线性函数，其偏导数为

$$
\frac{\partial V_{REF}}{\partial V_{DD}}=\frac{\sqrt{\beta_P}}{\sqrt{\beta_N}+\sqrt{\beta_P}} .
$$

将 $V_{REF}$ 与 $\partial V_{REF}/\partial V_{DD}$ 代入归一化灵敏度定义，公因式分母 $\sqrt{\beta_N} + \sqrt{\beta_P}$ 消去，得

$$
S_{V_{DD}}^{V_{REF}}=\frac{V_{DD}}{V_{REF}}\,\frac{\partial V_{REF}}{\partial V_{DD}}
=\frac{\sqrt{\beta_P}\,V_{DD}}{\sqrt{\beta_P}\,(V_{DD}-|V_{TP}|)+\sqrt{\beta_N}\,V_{TN}}
=\frac{V_{DD}}{V_{DD}-|V_{TP}|+\sqrt{\beta_N/\beta_P}\,V_{TN}} .
$$

### 第 4 步 — 匹配器件与单位灵敏度的一般条件

将 $V_{REF}$ 记为仿射函数 $V_{REF} = aV_{DD} + b$，其中

$$
a = \frac{\sqrt{\beta_P}}{\sqrt{\beta_N}+\sqrt{\beta_P}} > 0, \qquad
b = \frac{\sqrt{\beta_N}\,V_{TN}-\sqrt{\beta_P}\,|V_{TP}|}{\sqrt{\beta_N}+\sqrt{\beta_P}}.
$$

其灵敏度为

$$
S_{V_{DD}}^{V_{REF}} = \frac{aV_{DD}}{aV_{DD}+b} = \frac{1}{1 + \dfrac{\sqrt{\beta_N/\beta_P}\,V_{TN}-|V_{TP}|}{V_{DD}}},
$$

它等于 $1$ 当且仅当 $b = 0$，即 $\sqrt{\beta_N}\,V_{TN} = \sqrt{\beta_P}\,|V_{TP}|$。

对于题目所给的匹配情况 $\beta_N = \beta_P = \beta$ 且 $V_{TN} = |V_{TP}| = V_T$，该条件显然满足（$b = 0$，$a = 1/2$），于是

$$
V_{REF}=\frac{V_{DD}-|V_{TP}|+V_{TN}}{2}=\frac{V_{DD}}{2},\qquad
S_{V_{DD}}^{V_{REF}}=\frac{\sqrt{\beta}\,V_{DD}}{\sqrt{\beta}\,(V_{DD}-V_T)+\sqrt{\beta}\,V_T}=1 .
$$

此时有源分压器的特性与电阻分压器相同：$V_{DD}$ 变化 10%，$V_{REF}$ 也变化 10%。只要 $b \neq 0$（即 $\sqrt{\beta_N}\,V_{TN} \neq \sqrt{\beta_P}\,|V_{TP}|$），$S_{V_{DD}}^{V_{REF}}$ 就不等于 $1$（$\sqrt{\beta_N}\,V_{TN} > \sqrt{\beta_P}\,|V_{TP}|$ 时 $S < 1$，$\sqrt{\beta_N}\,V_{TN} < \sqrt{\beta_P}\,|V_{TP}|$ 时 $S > 1$），仅在高电源电压极限 $aV_{DD} \gg |b|$（即 $V_{DD} \gg \big|\sqrt{\beta_N/\beta_P}\,V_{TN} - |V_{TP}|\big|$）下才趋近于 $1$。
