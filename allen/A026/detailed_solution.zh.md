# 详细步骤 - A026

保持缓变沟道近似不变，将常数阈值 $V_T$ 替换为随沟道位置线性变化的近似式 $V_T(y) = V_{T0} + \alpha\,v(y)$，其中 $v(y)$ 为沟道位置 $y$（$0 \le y \le L$）处相对源极的电势。由于局部阈值向漏端递增，可动反型电荷沿沟道下降得更快；对沟道漂移电流关系从源端到漏端积分，即可得到修正后的线性区电流方程。

### 第 1 步 — 阈值随位置变化时的反型电荷

将 $V_T = V_{T0} + \alpha\,v(y)$ 代入式 (2.3-22) $Q_I(y) = C_{ox}[v_{GS} - v(y) - V_T]$，得到单位面积可动反型电荷幅值：

$$
Q_I(y) = C_{ox}\left[v_{GS} - V_{T0} - (1+\alpha)\,v(y)\right].
$$

此时沟道电势 $v(y)$ 以权重 $1+\alpha$（而非 $1$）削减反型电荷，因为 $v(y)$ 升高既减小了局部栅-沟道电压 $v_{GS} - v(y)$，又通过分布体效应抬高了局部阈值电压。为保证整条沟道连续导通（线性区），需处处满足 $Q_I(y) \ge 0$，即 $v_{GS} \ge V_{T0}$ 且 $v_{DS} \le (v_{GS} - V_{T0})/(1+\alpha)$。

### 第 2 步 — 漂移电流微分关系及源到漏积分

在缓变沟道近似下，宽为 $W$、长为 $dy$ 的微元沟道段电阻为 $dR = dy / [W\mu_n Q_I(y)]$（等价于电子漂移速率为 $\mu_n\,dv/dy$），微元压降 $dv = i_D\,dR$ 给出

$$
i_D = W\mu_n Q_I(y)\,\frac{dv}{dy}
\quad\Longrightarrow\quad
i_D\,dy = W\mu_n Q_I(y)\,dv .
$$

稳态下漏极电流 $i_D$ 在沟道各截面处处相等，从源端（$y = 0$，$v = 0$）到漏端（$y = L$，$v = v_{DS}$）积分：

$$
\int_0^L i_D\,dy = W\mu_nC_{ox}\int_0^{v_{DS}}\left[v_{GS} - V_{T0} - (1+\alpha)v\right]dv ,
$$

$$
i_DL = W\mu_nC_{ox}\left[(v_{GS} - V_{T0})v_{DS} - (1+\alpha)\frac{v_{DS}^2}{2}\right].
$$

### 第 3 步 — 修正后的线性区方程

两边同除以 $L$，得到重新推导的式 (2.3-27)：

$$
i_D = \frac{\mu_nC_{ox}W}{L}\left[(v_{GS} - V_{T0})v_{DS} - (1+\alpha)\frac{v_{DS}^2}{2}\right].
$$

极限检验：当 $\alpha = 0$（阈值恒为 $V_T = V_{T0}$）时，上式直接退化为题干给出的原式 (2.3-27)。

### 第 4 步 — 对夹断与饱和区的影响（补充推论）

令 $\partial i_D/\partial v_{DS} = 0$（等价于漏端夹断 $Q_I(L) = 0$），可得饱和漏源电压与饱和漏极电流：

$$
v_{DS(\mathrm{sat})} = \frac{v_{GS} - V_{T0}}{1+\alpha},
\qquad
i_{D(\mathrm{sat})} = \frac{\mu_nC_{ox}W}{2(1+\alpha)L}\,(v_{GS} - V_{T0})^2 .
$$

沿沟道递增的局部阈值使饱和漏源电压 $v_{DS(\mathrm{sat})}$ 与饱和电流 $i_{D(\mathrm{sat})}$ 均减小为原来的 $\dfrac{1}{1+\alpha}$。
