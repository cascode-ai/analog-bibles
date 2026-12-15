# 详细步骤 - R312

### 求测试电流

测试源驱动 $M_1$ 的漏极与 $M_2$ 的栅极。$M_2$ 源极 S 接 $M_1$ 栅极，并由 $C_1$ 接地。

<!-- diagram: diagram-01.cir -->

$\lambda=\gamma=0$ 且理想电流源开路，跟随器在 S 点提供流入 $C_1$ 的电流。在 X 点，测试电流提供 $R_D$ 支路电流和 $M_1$ 的受控漏极电流。因此

$$
(g_{m2}+sC_1)V_S=g_{m2}V_X,\qquad I_X=\frac{V_X}{R_D}+g_{m1}V_S.
$$

消去 $V_S$，求 $V_X/I_X$：

$$
Z_X(s)=R_D\,\frac{g_{m2}+sC_1}{g_{m2}K+sC_1},\qquad K=1+g_{m1}R_D.
$$

### 画阻抗幅值

将阻抗写成 $Z_0(1+s/\omega_z)/(1+s/\omega_p)$，其中

$$
Z_0=R_D/K,\qquad Z_\infty=R_D,\qquad
\omega_z=g_{m2}/C_1,\qquad \omega_p=K\omega_z .
$$

草图的纵量按低频电阻 $Z_0$ 归一化，横纵轴都用对数刻度。

$$
\frac{|Z_X(j\omega)|}{Z_0}
=\sqrt{\frac{1+u^2}{1+(u/K)^2}},\qquad
u=\omega/\omega_z,\qquad f=\omega/(2\pi).
$$

由于 $K>1$，归一化幅值从 1 连续上升至 $K$，零点频率低于极点频率。虚线是伯德渐近线，中段斜率为每十倍频 +20 dB。实际曲线在两拐点处平滑，零点处归一化幅值为 $\sqrt{2/(1+K^{-2})}$，$u=\sqrt K$ 处为 $\sqrt K$，极点处为 $\sqrt{(1+K^2)/2}$。图中示例取 $K=11$。

![从漏极看入的阻抗幅值](/q/R312/solution-impedance.zh.svg)

### 等效感性网络

端口导纳为 $1/R_D+g_{m1}g_{m2}/(g_{m2}+sC_1)$。第二项是电阻 $1/g_{m1}$ 与电感 $L=C_1/(g_{m1}g_{m2})$ 串联的导纳。该支路与 $R_D$ 并联。

<!-- diagram: diagram-02.cir -->
