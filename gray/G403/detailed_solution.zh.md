# 详细步骤 - G403

将两个输出写成 $v_{o1}=v_{oc}+v_{od}/2$、$v_{o2}=v_{oc}-v_{od}/2$，在检测节点列 KCL。由于两条支路相等，差模部分相互抵消，检测节点只通过两条并联支路响应 $v_{oc}$。然后把每条支路的阻抗由 $R_{cs}$ 改为 $R_{cs}\parallel 1/(sC_{cs})$，重复上述分析。

### 第 1 步 — 一般支路阻抗 $Z$ 下的检测节点方程

设每条支路的阻抗为 $Z$，检测节点电压为 $v_x$。由于理想的单位增益共模检测放大器输入电流为零，且其“−”输入端接直流参考 $V_{CM}$（交流地），故 $v_{cms}=v_x$。在检测节点列 KCL：

$$
\frac{v_{o1}-v_x}{Z}+\frac{v_{o2}-v_x}{Z}=sC_1v_x
\;\Rightarrow\;
\frac{2v_{oc}-2v_x}{Z}=sC_1v_x .
$$

$v_{od}$ 被消去，因此平衡的检测器不传递差模信号。解得

$$
a_{cms}(s)=\frac{v_{cms}}{v_{oc}}=\frac{1}{1+sC_1Z/2}.
$$

这就是由 $Z/2$（共模输出时两条支路并联）与 $C_1$ 构成的分压器。

### 第 2 步 — 只有电阻

当 $Z=R_{cs}$ 时：

$$
a_{cms}(s)=\frac{1}{1+sR_{cs}C_1/2},
$$

即在 $s=-2/(R_{cs}C_1)$ 处有一个实极点，直流增益为 1，高频增益降为 0。

### 第 3 步 — 电阻并联 $C_{cs}$

此时 $Z=R_{cs}\parallel\dfrac1{sC_{cs}}=\dfrac{R_{cs}}{1+sR_{cs}C_{cs}}$。代入第 1 步的结果，分子分母同乘 $1+sR_{cs}C_{cs}$：

$$
a_{cms}(s)=\frac{1+sR_{cs}C_{cs}}{1+sR_{cs}C_{cs}+sR_{cs}C_1/2}
=\frac{1+sR_{cs}C_{cs}}{1+sR_{cs}\left(C_{cs}+C_1/2\right)}.
$$

在 $s=-1/(R_{cs}C_{cs})$ 处有一个左半平面零点（left-half-plane zero），在 $s=-1/[R_{cs}(C_{cs}+C_1/2)]$ 处有一个极点；该极点的频率始终低于零点（$|z|/|p|=1+C_1/(2C_{cs})>1$，当 $C_{cs}\gg C_1/2$ 时紧邻零点下方）。当 $s\to\infty$ 时，增益趋于电容分压比

$$
a_{cms}(\infty)=\frac{C_{cs}}{C_{cs}+C_1/2}=\frac{2C_{cs}}{2C_{cs}+C_1}
$$

而不是 0。

### 第 4 步 — $C_{cs}$ 电容的作用

加入 $C_{cs}$ 后，检测器仍为一阶系统（单个极点频率下移，同时在其上方引入一个左半平面零点）。由

$$
\angle a_{cms}(j\omega)=\arctan(\omega R_{cs}C_{cs})-\arctan\!\left[\omega R_{cs}\left(C_{cs}+C_1/2\right)\right]=-\arctan\!\left(\frac{\omega R_{cs}C_1/2}{1+\omega^2 R_{cs}^2 C_{cs}(C_{cs}+C_1/2)}\right)
$$

可知，对任意 $\omega>0$，其相位滞后都严格小于纯电阻网络的 $\arctan(\omega R_{cs}C_1/2)$，最大相位滞后仅为 $\arcsin\!\left(\dfrac{C_1}{4C_{cs}+C_1}\right)$（而不再趋近 $90^\circ$），且在高频回到 $0^\circ$。当 $C_{cs}\gg C_1/2$ 时，二者构成紧邻的零极点对（pole–zero doublet），几乎相互抵消；此时检测器在高频表现为电容分压器（capacitive divider），增益接近 1，相位滞后很小。这消除了检测网络给共模反馈（CMFB）环路带来的大部分相位滞后，从而改善其相位裕度。

代价是给运放输出增加了额外负载：对差模信号而言，检测器的中点是交流地，因此每个 $C_{cs}$ 都直接加到其所在输出端的差模负载电容上。
