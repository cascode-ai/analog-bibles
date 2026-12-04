# 详细步骤 - R245

### 1. 导通前的分压

两个栅极都接 X，源极都接地。$V_X\le V_{TH}=0.7$ V 时两管的电流为零。左侧 $R_1$ 和 $R_2$ 分压，得到 $V_X=V_{DD}/a$，其中 $a=1+R_1/R_2$。右侧 $R_1$ 无电流，故 $V_Y=V_{DD}$。当 $V_{DD}=aV_{TH}=V_{\mathrm{on}}$ 时，栅压达到阈值。

### 2. 导通后的节点方程

$M_2$ 为二极管连接，导通时处于饱和。左侧 $R_1$ 的电流在 X 点分流给 $R_2$ 和 $M_2$。令 $w=V_X-V_{TH}$，得

$$
\frac{V_{DD}-V_X}{R_1}=\frac{V_X}{R_2}+\frac{\beta w^2}{2}
\quad\Longrightarrow\quad
\frac{\beta R_1}{2}w^2+aw=V_{DD}-V_{\mathrm{on}}.
$$

导通段取非负根。若 $M_1$ 饱和，其电流等于 $M_2$ 的电流，右侧电阻给出 $V_Y=V_{DD}-R_1I_{D2}=aV_X$。该解满足 $V_{DS1}=V_Y\ge V_X>V_X-V_{TH}$，验证了饱和假设。

$$
a=1+\frac{R_1}{R_2},\qquad V_{\mathrm{on}}=aV_{TH},
\qquad
V_X=
\begin{cases}
V_{DD}/a,&V_{DD}\le V_{\mathrm{on}},\\[2pt]
V_{TH}+\dfrac{\sqrt{a^2+2\beta R_1(V_{DD}-V_{\mathrm{on}})}-a}{\beta R_1},
&V_{DD}>V_{\mathrm{on}} ,
\end{cases}
\qquad V_Y=aV_X .
$$

### 3. 曲线形状与算例

由二次方程得导通后的斜率 $dV_X/dV_{DD}=1/(a+\beta R_1w)$ 与 $dV_Y/dV_{DD}=a/(a+\beta R_1w)$。当 $w=0$ 时，二者分别等于截止段斜率 $1/a$ 和 1。随 $w$ 增大，两斜率均减小。取 $\beta=1\ \mathrm{mA/V^2}$、$R_1=10\ \mathrm{k}\Omega$、$R_2=20\ \mathrm{k}\Omega$，导通点为 1.05 V。电源为 3 V 时，$(V_X,V_Y)\approx(1.192,1.788)$ V。若导通电压达到或超过 3 V，扫程内只有两段直线。

![两节点电压的电源扫描](/q/R245/solution-voltage-sweep.zh.svg)
