# 详细步骤 - R286

### 输出节点方程与传递函数

理想输入电压源将 $V_X$ 固定为 $V_{in}$。理想受控源 $-AV_{in}$（$A>0$）经 $R_{out}>0$ 驱动 Y，反馈电容 $C_F$ 跨接 X 与 Y。 电压均为相对于初始工作点的变化量。

<!-- diagram: diagram-01.cir -->

对流出 Y 的电流列 KCL，并在初始变化量为零的条件下作拉普拉斯变换。

$$
\frac{V_Y+AV_{in}}{R_{out}}+sC_F(V_Y-V_{in})=0,
\qquad
V_Y(1+s\tau)=V_{in}(sR_{out}C_F-A),
\qquad
\tau=R_{out}C_F.
$$

电压比为 $H(s)=(sR_{out}C_F-A)/(1+s\tau)$。极点在 $-1/\tau$。反馈电容贡献的分子项与放大器项在 $s_z=+A/(R_{out}C_F)$ 处抵消，产生右半平面零点。直流增益为 $-A$，高频增益为 $1$。

### 阶跃响应

理想阶跃输入为 $V_{in}(s)=\Delta V/s$，将 $H(s)$ 乘以 $\Delta V/s$。做部分分式展开时，提取 $\Delta V$ 后，$1/s$ 项的系数为 $-A$；把分式通分后比较分子的 $s$ 项，即得另一项的系数 $R_{out}C_F+A\tau$。

$$
\begin{aligned}
V_Y(s)
&=\Delta V\frac{sR_{out}C_F-A}{s(1+s\tau)}\\
&=\Delta V\left[-\frac{A}{s}+\frac{R_{out}C_F+A\tau}{1+s\tau}\right]\\
&=\Delta V\left[-\frac{A}{s}+\frac{A+1}{s+1/\tau}\right].
\end{aligned}
$$

$1/(s+1/\tau)$ 的拉普拉斯逆变换在 $t\ge0$ 时为 $e^{-t/\tau}$，因此

$$
V_Y(t)=\Delta V\left[-A+\left(A+1\right)e^{-t/\tau}\right],
\qquad t\ge0 .
$$

输出初值为 $\Delta V$，终值为 $-A\Delta V$。初值也可将 KCL 跨越阶跃积分求得。电阻无法提供冲激电流，因此 $V_X-V_Y$ 连续，Y 随 X 一起跳变。
