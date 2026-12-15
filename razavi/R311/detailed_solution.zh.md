# 详细步骤 - R311

### 求测试电流

测试源驱动 $M_2$ 的源极，该点也是 $M_1$ 的栅极。在 $M_1$ 的漏极 D，$C_1$ 与 $R_D$ 并联。

$\lambda=\gamma=0$，故输出电导和体效应均忽略。理想电流源在测试时开路，因此 $M_2$ 源极吸取 $I_X=g_{m2}(V_X-V_D)$。在 D 点，$M_1$ 向地抽取增量漏极电流 $g_{m1}V_X$。由 KCL 得

$$
(1/R_D+sC_1)V_D=-g_{m1}V_X,\qquad I_X=g_{m2}(V_X-V_D).
$$

消去 $V_D$，求 $V_X/I_X$：

$$
Z_X(s)=\frac{1+sR_DC_1}{g_{m2}(K+sR_DC_1)},\qquad K=1+g_{m1}R_D.
$$

### 画阻抗幅值

将阻抗写成 $Z_0(1+s/\omega_z)/(1+s/\omega_p)$，其中

$$
Z_0=1/(g_{m2}K),\qquad Z_\infty=1/g_{m2},\qquad
\omega_z=1/(R_DC_1),\qquad \omega_p=K\omega_z .
$$

草图的纵量按低频电阻 $Z_0$ 归一化，横纵轴都用对数刻度。

$$
\frac{|Z_X(j\omega)|}{Z_0}
=\sqrt{\frac{1+u^2}{1+(u/K)^2}},\qquad
u=\omega/\omega_z,\qquad f=\omega/(2\pi).
$$

由于 $K>1$，归一化幅值从 1 连续上升至 $K$，零点频率低于极点频率。虚线是伯德渐近线，中段斜率为每十倍频 +20 dB。实际曲线在两拐点处平滑，零点处归一化幅值为 $\sqrt{2/(1+K^{-2})}$，$u=\sqrt K$ 处为 $\sqrt K$，极点处为 $\sqrt{(1+K^2)/2}$。图中示例取 $K=11$。

![从源极看入的阻抗幅值](/q/R311/solution-impedance.zh.svg)

### 等效感性网络

把阻抗写成 $Z_X=Z_0+(Z_\infty-Z_0)s/(s+\omega_p)$。第二项对应电阻 $Z_\infty-Z_0$ 与电感 $L=(Z_\infty-Z_0)/\omega_p$ 并联。因此 $L=g_{m1}R_D^2C_1/(g_{m2}K^2)$，在 $g_{m1}R_D$ 很大时趋于 $C_1/(g_{m1}g_{m2})$。
