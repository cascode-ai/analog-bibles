# 详细步骤 - G081

把每个约束转化为某个设计变量的界限。饱和要求限定过驱动电压 $V_{ov}=V_{GS}-V_t$。输出灵敏度要求限定 $\lambda$，再经 $\lambda=(dX_d/dV_{DS})/L_{\text{eff}}$ 限定沟道长度。电流随后确定 $W/L_{\text{eff}}$。最后把栅面积写成 $V_{ov}$ 和 $L_{\text{eff}}$ 的函数，看它在允许范围的哪一端最小。

### 第 1 步 — 约束 (i)：最大过驱动电压

当 $V_{DS2}\ge V_{GS}-V_t=V_{ov}$ 时 $M_2$ 处于饱和区。它的源极接地，所以 $V_{DS2}=V_{OUT}$（同时，二极管连接的 $M_1$ 满足 $V_{DS1}=V_{GS}=V_t+V_{ov}>V_{ov}$，只要 $V_{ov}>0$ 就始终处于饱和区）。要在 $V_{OUT}=0.2$ V 时仍保持饱和，必须

$$
V_{ov}\le0.2\ \mathrm V .
$$

### 第 2 步 — 约束 (iii)：最小沟道长度

在饱和区、$V_{GS}$ 固定时 $I_{OUT}\propto1+\lambda V_{OUT}$，而二极管连接的 $M_1$ 使栅源电压保持不变。对于 $V_{OUT}$ 增加 1 V（且 $V_{OUT}\ge0.2$ V），

$$
\frac{\Delta I_{OUT}}{I_{OUT}}=\frac{\lambda\,\Delta V_{OUT}}{1+\lambda V_{OUT}}<\lambda\,(1\ \mathrm V).
$$

采用常规一阶界限（忽略分母中很小的 $\lambda V_{OUT}\ll1$），令 $\lambda\,(1\ \mathrm V)\le0.01$，得到

$$
\lambda\le0.01\ \mathrm{V^{-1}},
$$

这保证对一切 $V_{OUT}\ge0.2$ V 均有 $\Delta I_{OUT}/I_{OUT}<1\%$。（若在最坏情况 $V_{OUT}=0.2$ V 处解精确不等式 $\lambda/(1+0.2\lambda)<0.01$，则得 $\lambda<0.01002\ \mathrm{V^{-1}}$、$L_{\text{eff}}>1.996\ \mu\mathrm m$，仅相差 $0.2\%$，可忽略。）等价地，在 50 µA 下 $r_o=(1+\lambda V_{DS})/(\lambda I_D)\approx1/(\lambda I_D)\ge2\ \mathrm{M\Omega}$。由题给的沟道长度调制模型，

$$
\lambda=\frac{dX_d/dV_{DS}}{L_{\text{eff}}}\le0.01\ \mathrm{V^{-1}}
\quad\Rightarrow\quad
L_{\text{eff}}\ge\frac{0.02\ \mu\mathrm{m/V}}{0.01\ \mathrm{V^{-1}}}=2.0\ \mu\mathrm m .
$$

### 第 3 步 — 面积与设计变量的关系

约束 (ii) 固定了电流。确定尺寸时忽略很小的 $1+\lambda V_{DS}$ 因子，

$$
I_D=\frac{k'}2\frac W{L_{\text{eff}}}V_{ov}^2
\quad\Rightarrow\quad
W=\frac{2I_D}{k'V_{ov}^2}L_{\text{eff}} .
$$

单个器件的栅面积为 $W\times L$，其中绘制长度（drawn length）$L_{\text{drwn}}=L_{\text{eff}}+2L_d$：

$$
A=W\,L_{\text{drwn}}=\frac{2I_D}{k'V_{ov}^2}\,L_{\text{eff}}\,(L_{\text{eff}}+2L_d).
$$

$A$ 随 $L_{\text{eff}}$ 单调增大，并按 $1/V_{ov}^2$ 减小（即便保留 $1+\lambda V_{DS}=1+(dX_d/dV_{DS})V_{DS}/L_{\text{eff}}$，该单调性依然成立）。沟道越长，同样的电流需要按比例更宽的器件，所以面积大致按 $L^2$ 增长。因此两个相同器件的总面积 $2A$ 在允许的最大过驱动电压和允许的最短沟道长度处取最小值：

$$
V_{ov}=0.2\ \mathrm V,\qquad L_{\text{eff}}=2.0\ \mu\mathrm m .
$$

### 第 4 步 — 尺寸与面积

$$
\frac W{L_{\text{eff}}}=\frac{2(50\ \mu\mathrm A)}{(194\ \mu\mathrm{A/V^2})(0.2\ \mathrm V)^2}=\frac{100\ \mu\mathrm A}{7.76\ \mu\mathrm A}=12.89,
\qquad W=12.887\times(2.0\ \mu\mathrm m)=25.77\ \mu\mathrm m\approx25.8\ \mu\mathrm m,
$$

$$
L_{\text{drwn}}=L_{\text{eff}}+2L_d=2.0\ \mu\mathrm m+2(0.09\ \mu\mathrm m)=2.18\ \mu\mathrm m .
$$

两个晶体管都取 $W=25.8\ \mu\mathrm m$、$L=2.18\ \mu\mathrm m$（绘制尺寸），$V_{GS}=V_t+V_{ov}=0.8$ V。用未舍入的 $W=25.77\ \mu\mathrm m$ 计算栅面积，得：

| 面积 | 每个器件 | 总计（$M_1+M_2$） |
|---|---|---|
| $W\times L_{\text{drwn}}$ | 56.2 µm² | 112 µm² |
| $W\times L_{\text{eff}}$ | 51.5 µm² | 103 µm² |

（若在 $V_{DS}=V_{GS}=0.8$ V 处保留 $1+\lambda V_{DS}$ 因子进行尺寸设计，则 $1+\lambda V_{DS}=1.008$ 使 $W$ 略减至 $25.6\ \mu\mathrm m$，总绘制栅面积约为 $111.5\ \mu\mathrm m^2$。）

### 第 5 步 — 验证各项约束

- (i)：$V_{DS,\text{sat}}=V_{ov}=0.2$ V，因此 $V_{OUT}\ge0.2$ V 时 $M_2$ 保持饱和（二极管连接的 $M_1$ 满足 $V_{DS1}=V_{GS}=0.8$ V $>V_{ov}$）。
- (ii)：当 $I_{IN}=50\ \mu\mathrm A$ 时，电流镜给出 $I_{OUT}/I_{IN}=(1+\lambda V_{OUT})/(1+\lambda V_{GS})$，因此 $V_{OUT}=V_{GS}=0.8$ V 时 $I_{OUT}=I_{IN}=50\ \mu\mathrm A$。在 $W=25.8\ \mu\mathrm m$ 下计入 $M_1$ 的 $1+\lambda V_{GS}=1.008$ 因子后，实际 $V_{ov}$ 从 $0.200$ V 略降至 $0.199$ V，确保 $M_2$ 在 $V_{OUT}=0.2$ V 处仍稳妥处于饱和区（此时 $I_{OUT}=49.7\ \mu\mathrm A$）。
- (iii)：$\lambda=0.02/2.0=0.01\ \mathrm{V^{-1}}$，$r_o\approx1/(0.01\ \mathrm{V^{-1}}\cdot50\ \mu\mathrm A)=2.0\ \mathrm{M\Omega}$（在 $I_{OUT}=50\ \mu\mathrm A$、$V_{OUT}\ge0.2$ V 下精确值 $r_o=(1+\lambda V_{OUT})/(\lambda I_{OUT})\ge2.004\ \mathrm{M\Omega}$）。即使在饱和区边缘的最坏情况（$V_{OUT}$ 从 0.2 V 增至 1.2 V），精确相对变化也为 $(1+0.012)/(1+0.002)-1=0.00998=0.998\%<1\%$（而从 1 V 增至 2 V 时为 $(1+0.02)/(1+0.01)-1=0.00990=0.990\%<1\%$）。
