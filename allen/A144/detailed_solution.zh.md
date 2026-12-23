# 详细步骤 - A144

采用差模半边电路：对纯差模输入，公共源极节点是交流地，所以每一侧都是由 $\pm v_{id}/2$ 驱动的共源级，负载为电阻约 $1/g_{m3}$ 的二极管连接 PMOS。单端增益是这样一级增益的一半，又因为两管偏置电流相同，它化简为工艺参数与尺寸之比。

### 第 1 步 — 半边电路

在零差模输入（$v_1 = v_2$）的直流静态下，由匹配对（M1–M2 与 M3–M4）的对称性可知，尾电流均分，四个晶体管均工作在饱和区且静态漏极电流 $I_D = I_{SS}/2 = 25\ \mu\mathrm{A}$。

$v_{id}=v_1-v_2$ 对称加入时，M1 的栅极变化 $+v_{id}/2$，M2 的栅极变化 $-v_{id}/2$。两管信号漏极电流大小相等、方向相反，没有差模信号电流流入尾电流管 M5，公共源极节点电位保持不变（$v_s = 0$）：对差模信号它是交流地，且与 M5 的输出电阻 $r_{ds5}$ 无关。由于 $v_s = 0$，M1 和 M2 的衬底偏置效应不影响差模增益（PMOS 衬底接 $V_{DD}$ 时，同样有 $v_{bs3} = v_{bs4} = 0$）。于是每一侧都是共源级，负载为二极管连接的 PMOS，对交流地（$V_{DD}$）呈现电导 $g_{m3}+g_{ds3}$，并与 $g_{ds1}$ 并联。

### 第 2 步 — 单端增益

对第 1 侧，在 $v_{o1}$ 处列 KCL：

$$
g_{m1}\frac{v_{id}}{2}+(g_{m3}+g_{ds1}+g_{ds3})v_{o1}=0
\quad\Rightarrow\quad
\frac{v_{o1}}{v_{id}}=-\frac{g_{m1}}{2(g_{m3}+g_{ds1}+g_{ds3})}\approx-\frac{g_{m1}}{2g_{m3}} .
$$

第 2 侧 M2 栅极输入为 $-v_{id}/2$，在 $v_{o2}$ 处列 KCL 得幅值相同、符号相反的增益：

$$
\frac{v_{o2}}{v_{id}}=+\frac{g_{m2}}{2(g_{m4}+g_{ds2}+g_{ds4})}\approx+\frac{g_{m2}}{2g_{m4}} .
$$

### 第 3 步 — 用器件参数表示

采用饱和区一阶跨导公式 $g_m \approx \sqrt{2K'(W/L)I_D}$（因 $V_{DS}$ 未给出，忽略微小因子 $1+\lambda V_{DS}$），结合匹配条件 $(W/L)_2=(W/L)_1$、$(W/L)_4=(W/L)_3$ 及相同电流 $I_D = I_{SS}/2$，电流相消：

$$
\frac{v_{o2}}{v_{id}}\approx+\frac{g_{m2}}{2g_{m4}}=+\frac{1}{2}\sqrt{\frac{K'_N(W/L)_1}{K'_P(W/L)_3}}=\frac{1}{2}\sqrt{\frac{110}{50}}\sqrt{\frac{(W/L)_1}{(W/L)_3}}=0.742\sqrt{\frac{(W/L)_1}{(W/L)_3}} .
$$

四个晶体管 $W/L$ 相等时，增益为 $v_{o2}/v_{id}\approx+0.74\ \mathrm{V/V}$，$v_{o1}/v_{id}\approx-0.74\ \mathrm{V/V}$。在一阶近似（$g_{ds}\ll g_m$）下，只要所有器件保持饱和，该值与 $I_{SS}$ 无关。

### 第 4 步 — 输出电导的影响

由 $g_{ds}\approx\lambda I_D$ 及 $I_D = 25\ \mu\mathrm{A}$（$L = 1\ \mu\mathrm{m}$），每侧的总输出电导为

$$
g_{ds2}+g_{ds4}=(\lambda_N+\lambda_P)I_D=(0.04+0.05)\ \mathrm{V^{-1}}\cdot 25\ \mu\mathrm{A}=2.25\ \mu\mathrm{S}.
$$

由于题中未给出共同的 $W/L$ 具体数值，记 $(W/L)_1=(W/L)_2=(W/L)_3=(W/L)_4=W/L$，则 $g_{m2}=\sqrt{2(110\ \mu\mathrm{A/V^2})(W/L)(25\ \mu\mathrm{A})}=74.16\sqrt{W/L}\ \mu\mathrm{S}$，$g_{m4}=\sqrt{2(50\ \mu\mathrm{A/V^2})(W/L)(25\ \mu\mathrm{A})}=50.0\sqrt{W/L}\ \mu\mathrm{S}$，故

$$
\frac{v_{o2}}{v_{id}}=\frac{g_{m2}}{2(g_{m4}+g_{ds2}+g_{ds4})}=\frac{74.16\sqrt{W/L}\ \mu\mathrm{S}}{2\bigl(50.0\sqrt{W/L}+2.25\bigr)\ \mu\mathrm{S}}=\frac{0.742}{1+0.045/\sqrt{W/L}}.
$$

取典型情形 $W/L=1$（即 $W=L=1\ \mu\mathrm{m}$），$g_{m2}=74.16\ \mu\mathrm{S}$，$g_{m4}=50.0\ \mu\mathrm{S}$，按未舍入中间值计算得

$$
\frac{v_{o2}}{v_{id}}=\frac{74.16\ \mu\mathrm{S}}{2(50.0+2.25)\ \mu\mathrm{S}}=0.710\ \mathrm{V/V}\approx 0.71\ \mathrm{V/V},
$$

相应 $v_{o1}/v_{id}\approx-0.71\ \mathrm{V/V}$。若共同的 $W/L$ 更大（例如 $W/L=10$ 时为 $0.731\ \mathrm{V/V}$），$g_{m4}$ 随 $\sqrt{W/L}$ 增大而 $g_{ds2}+g_{ds4}$ 保持 $2.25\ \mu\mathrm{S}$ 不变，增益会进一步趋近于 $0.742\ \mathrm{V/V}$。

尺寸相等时二极管负载使增益低于 1；要获得大增益，$(W/L)_1/(W/L)_3$ 必须随所需增益按平方增长。
