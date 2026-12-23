# 详细步骤 - A252

对根为实数且位于左半平面、相距很远的三次分母，每个系数都由最低几个极点倒数的乘积主导，因此每个极点可由相邻系数之比求得。结合 $R_z\ll R_I,R_{II}$ 与两级运放常见的增益、电容不等式简化各系数，并由分子直接读出零点。

### 第 1 步 — 极点相距很远时的系数比

设三个实数左半平面极点为 $p_1$、$p_2$、$p_4 < 0$，且满足 $|p_1|\ll|p_2|\ll|p_4|$。对归一化三次分母因式分解并展开：

$$
1+bs+cs^2+ds^3=\Big(1+\frac{s}{|p_1|}\Big)\Big(1+\frac{s}{|p_2|}\Big)\Big(1+\frac{s}{|p_4|}\Big),
$$

由韦达关系精确得到

$$
b=\frac{1}{|p_1|}+\frac{1}{|p_2|}+\frac{1}{|p_4|},\qquad
c=\frac{1}{|p_1||p_2|}+\frac{1}{|p_1||p_4|}+\frac{1}{|p_2||p_4|},\qquad
d=\frac{1}{|p_1||p_2||p_4|}.
$$

由于 $|p_1|\ll|p_2|\ll|p_4|$，$b$ 和 $c$ 中只保留主导项：

$$
b\approx\frac{1}{|p_1|},\qquad c\approx\frac{1}{|p_1||p_2|},\qquad d=\frac{1}{|p_1||p_2||p_4|},
$$

于是（因系数 $b,c,d$ 均为正，实极点 $p_k=-|p_k|$）

$$
p_1\approx-\frac{1}{b},\qquad p_2\approx-\frac{b}{c},\qquad p_4\approx-\frac{c}{d}.
$$

### 第 2 步 — 主极点 $p_1$

将精确系数 $b$ 重新分组，把第一级输出节点 $V_I$ 处经密勒倍增的补偿电容项单独分离出来：

$$
b=(1+g_{mII}R_{II})R_IC_c+C_IR_I+(C_{II}+C_c)R_{II}+R_zC_c.
$$

将各项与主导密勒项 $g_{mII}R_IR_{II}C_c$（及 $(1+g_{mII}R_{II})R_IC_c$）比较：
- 由题设 $R_z\ll R_I$，有 $R_zC_c\ll R_IC_c$；
- 当 $C_I\ll(1+g_{mII}R_{II})C_c$ 时（在常见的 $C_I\ll C_c$ 且 $g_{mII}R_{II}\gg1$ 下很容易满足），有 $C_IR_I\ll(1+g_{mII}R_{II})R_IC_c$；
- 当 $g_{mII}R_IC_c\gg C_{II}+C_c$（等价于 $g_{mII}R_I\gg 1+C_{II}/C_c$，第一级输出电阻 $R_I$ 足够大）时，有 $(C_{II}+C_c)R_{II}\ll g_{mII}R_IR_{II}C_c$。

保留含密勒电容的项 $(1+g_{mII}R_{II})R_IC_c$，得到中间形式：

$$
b\approx R_IC_c+g_{mII}R_IR_{II}C_c=(1+g_{mII}R_{II})R_IC_c
\implies p_1\cong\frac{-1}{(1+g_{mII}R_{II})R_IC_c}.
$$

（注：$R_IC_c$ 本身比 $g_{mII}R_IR_{II}C_c$ 小 $1/(g_{mII}R_{II})$ 倍，与被忽略的 $(C_{II}+C_c)R_{II}$ 项量级相近，这里保留它是为了体现密勒倍增因子 $1+g_{mII}R_{II}$。）进一步利用第二级高直流增益条件 $g_{mII}R_{II}\gg1$，略去 $1+g_{mII}R_{II}$ 中的 "$1$"：

$$
b\approx g_{mII}R_{II}R_IC_c
\implies p_1\cong\frac{-1}{g_{mII}R_{II}R_IC_c}.
$$

### 第 3 步 — 输出极点 $p_2$

从精确系数 $c$ 中提出因子 $R_IR_{II}$：

$$
c=R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II})+R_zC_c(R_IC_I+R_{II}C_{II})
=R_IR_{II}\!\left[C_IC_{II}+C_cC_I\!\left(1+\frac{R_z}{R_{II}}\right)+C_cC_{II}\!\left(1+\frac{R_z}{R_I}\right)\right].
$$

由题设 $R_z\ll R_I,R_{II}$，既有 $R_z/R_{II}\ll1$ 又有 $R_z/R_I\ll1$，此时无需任何电容假设即可得

$$
c\approx R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II}).
$$

代入第 2 步的 $b\approx g_{mII}R_IR_{II}C_c$，得

$$
p_2\approx-\frac{b}{c}\cong\frac{-g_{mII}R_IR_{II}C_c}{R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II})}
=\frac{-g_{mII}C_c}{C_IC_{II}+C_cC_I+C_cC_{II}}
=\frac{-g_{mII}/C_{II}}{1+C_I/C_c+C_I/C_{II}}.
$$

若进一步有 $C_I\ll C_c$ 且 $C_I\ll C_{II}$（等价于 $C_I(C_c+C_{II})\ll C_cC_{II}$），分母简化为 $C_cC_{II}$，于是

$$
p_2\cong\frac{-g_{mII}}{C_{II}}.
$$

### 第 4 步 — 由 $R_z$ 引入的极点

利用第 3 步的 $c\approx R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II})$（已用 $R_z\ll R_I,R_{II}$；等价地，若直接用精确 $c$ 除以 $d$，会多出 $1/(R_IC_I)+1/(R_{II}C_{II})$，相比 $1/(R_zC_I)+1/(R_zC_{II})$ 可忽略）和 $d=R_IR_{II}R_zC_IC_{II}C_c$：

$$
\frac{c}{d}\approx\frac{C_IC_{II}+C_cC_I+C_cC_{II}}{R_zC_IC_{II}C_c}
=\frac{1}{R_z}\Big(\frac{1}{C_c}+\frac{1}{C_{II}}+\frac{1}{C_I}\Big)\approx\frac{1}{R_zC_I},
$$

最后一步同样用到 $C_I\ll C_c,C_{II}$（第一级输出节点 $V_I$ 为内部节点，只有很小的器件寄生电容，故 $1/C_I\gg 1/C_c+1/C_{II}$）。因此

$$
p_4\cong\frac{-1}{R_zC_I}.
$$

对极点相距很远的假设 $|p_1|\ll|p_2|\ll|p_4|$ 做自洽性检验：$|p_1|/|p_2|\approx C_{II}/(g_{mII}^2R_IR_{II}C_c)\ll1$，而 $|p_2|/|p_4|\approx g_{mII}R_z(C_I/C_{II})\ll1$；即使取 $R_z=(1+C_{II}/C_c)/g_{mII}$ 使零点抵消 $p_2$，也有 $|p_2|/|p_4|\approx C_I/C_{II}+C_I/C_c\ll1$，在 $C_I\ll C_c,C_{II}$ 时仍自洽。

### 第 5 步 — 零点

无需近似：在 $R_z\neq1/g_{mII}$ 时，当 $1-s\big[(C_c/g_{mII})-R_zC_c\big]=0$ 时分子为零，即

$$
z_1=\frac{1}{C_c(1/g_{mII}-R_z)}.
$$

$R_z<1/g_{mII}$ 时它位于右半平面，$R_z=1/g_{mII}$ 时移至无穷远（右半平面零点被消除），$R_z>1/g_{mII}$ 时进入左半平面，这正是调零电阻改善相位裕度的作用机制。
