# 详细步骤 - R038

**思路：** 输入为低电平时，先让初始带电的串联电容放电；状态稳定后，再在 $t=t_1$ 施加上升沿。浮置栅极使两个电容失去相等的电荷，电容比决定阶跃前终点。

### 1. 模型、初始电压与等电荷放电

将输入端记为 S，浮置栅极记为 G。按图定义：

$$V_{C1}=V_G-V_S,\qquad V_{C2}=V_X-V_G,\qquad r=\frac{C_1}{C_2}>0.$$

采用 $\lambda=0$ 的理想长沟道平方律，忽略漏电、栅电流及 $C_1,C_2$ 以外的电容。沟道强度参数 $\mu_nC_{ox}(W/L)$ 的单位为 $\mathrm{A/V^2}$；$\mu_n$ 为迁移率，$C_{ox}$ 为单位面积栅氧电容，$W/L$ 为宽长比。定义：

$$\tau_1=\frac{C_1}{(2.3\,\mathrm V)\mu_nC_{ox}(W/L)}.$$

表中非零 $\lambda$ 会改变时间规律，解析图明确忽略它。阶跃前 $V_S=V_{in}=0$，体端接地使 $V_{SB}=0$；即使保留体效应，也有 $V_{TH}=0.7\,\mathrm V$。假定低电平持续足够久，使所选电容比下的状态已经稳定。

初始两电容电压均为 3 V，故：

$$V_G(0)=3\,\mathrm V,\qquad V_X(0)=6\,\mathrm V.$$

令 $I_D$ 从 X 流向 S。X 节点 KCL 给出 $C_2\dot V_{C2}=-I_D$；栅电荷守恒给出 $C_1\dot V_{C1}-C_2\dot V_{C2}=0$。因此：

$$C_1\dot V_{C1}=C_2\dot V_{C2}=-I_D.$$

两电容失去的电荷 $\Delta q(t)=\int_0^t I_D\,dt$ 相同；除非电容相等，电压降并不相同：

$$V_{GS}=3\,\mathrm V-\frac{\Delta q}{C_1},\quad
V_{DG}=3\,\mathrm V-\frac{\Delta q}{C_2},\quad
V_X=6\,\mathrm V-\Delta q\left(\frac1{C_1}+\frac1{C_2}\right).$$

### 2. 低电平：饱和放电及边界

在低电平区间，定义 $u=V_{GS}-0.7\,\mathrm V$、$d=V_{DS}=V_X$。初始 $u=2.3\,\mathrm V$、$d=6\,\mathrm V>u$，所以沟道饱和：

$$I_D=\frac{\mu_nC_{ox}(W/L)}2u^2,\qquad
\frac{du}{dt}=-\frac{\mu_nC_{ox}(W/L)}{2C_1}u^2.$$

积分得：

$$u(t)=\frac{(2.3\,\mathrm V)\,2\tau_1}{t+2\tau_1},\qquad
V_X(t)=6\,\mathrm V-(2.3\,\mathrm V)(1+r)\frac{t}{t+2\tau_1}.$$

此式只适用于 $d\ge u$。由等电荷关系，饱和判据为：

$$3.7\,\mathrm V-r\frac{\Delta q}{C_1}\ge0.$$

若饱和持续到零过驱动，$\Delta q/C_1\to2.3\,\mathrm V$，因此电容比分界为：

$$r_c=\frac{3.7}{2.3}=\frac{37}{23}=1.60869565.$$

$r\le r_c$ 时，有限时间的放电始终饱和，渐近达到：

$$V_X(t_1^-)\simeq(3.7-2.3r)\,\mathrm V,\quad
V_{C1}\to0.7\,\mathrm V,\quad V_{C2}\to(3-2.3r)\,\mathrm V.$$

误差按 $1/t$ 衰减。等号时，阶跃前 X 极限为零；$r=r_c$ 下，$u>0$ 时始终有 $d=(1+r_c)u>u$，所以临界情形仍为饱和区代数慢尾。

### 3. 大电容比：线性区放电至零

$r>r_c$ 时，器件在截止前先到达 $d=u$。边界电荷、电压及时间为：

$$\frac{\Delta q_b}{C_1}=\frac{3.7\,\mathrm V}{r},\qquad
d_b=V_{X,b}=\left(2.3-\frac{3.7}{r}\right)\mathrm V,$$

$$t_b=2\tau_1
\frac{(3.7\,\mathrm V)/r}{2.3\,\mathrm V-(3.7\,\mathrm V)/r}.$$

之后采用完整线性区公式及相同的电荷平衡：

$$I_D=\mu_nC_{ox}(W/L)(ud-d^2/2),\qquad
\dot d=-I_D\left(\frac1{C_1}+\frac1{C_2}\right).$$

消去电荷得 $u=u_f+d/(1+r)$，其中：

$$u_f=2.3\,\mathrm V-\frac{6\,\mathrm V}{1+r}>0.$$

所以：

$$\dot d=-\frac{\mu_nC_{ox}(W/L)}{C_1}
\left[(1+r)u_f d+\frac{1-r}{2}d^2\right].$$

由 $t_b$、$d_b$ 接续的显式解为：

$$T_{\mathrm{tri}}=\frac{C_1}{\mu_nC_{ox}(W/L)(1+r)u_f},$$

$$
d(t)=\frac{d_b e^{-(t-t_b)/T_{\mathrm{tri}}}}
{1+\dfrac{(1-r)d_b}{2(1+r)u_f}
[1-e^{-(t-t_b)/T_{\mathrm{tri}}}]}.
$$

它以正的终态过驱动指数趋近 $V_X=0$。例如 $r=2$ 时，$t_b/\tau_1=8.222222$、$d_b=0.45\,\mathrm V$、$u_f=0.3\,\mathrm V$、$T_{\mathrm{tri}}/\tau_1=2.555556$。在本 $\lambda=0$ 模型下，两区电流及一阶偏导在 $d=u$ 处相同。

### 4. 上升沿与阶跃后保持

理想边沿时，因沟道电流有限，X 节点冲激 KCL 给出 $C_2\Delta V_{C2}=0$；栅节点冲激 KCL 随之给出 $C_1\Delta V_{C1}=C_2\Delta V_{C2}=0$。S 上升 3 V，因此：

$$\Delta V_G=\Delta V_X=\Delta V_S=+3\,\mathrm V.$$

阶跃前已经稳定时：

$$V_X(t_1^+)\simeq
\begin{cases}
(6.7-2.3r)\,\mathrm V,&r\le37/23,\\
3\,\mathrm V,&r>37/23.
\end{cases}$$

$r\le r_c$ 时，$V_{GS}\simeq0.7\,\mathrm V$，固定阈值模型的沟道电流为零。恢复 $V_S=3\,\mathrm V$ 时表中的反偏体效应，阈值约升至 1.16177 V，器件更明确地截止。

$r>r_c$ 时，$V_X=V_S=3\,\mathrm V$，所以无论沟道是否开启，都有 $V_{DS}=0$、$I_D=0$。固定阈值下，$V_{GS}=3\,\mathrm V-6\,\mathrm V/(1+r)>0.7\,\mathrm V$。因此这条分支不能一概称为截止：保持也可以由漏源等电位造成。例如 $r=3$ 给出 $V_{GS}=1.5\,\mathrm V$，高于计入体效应后的阈值，但 $V_{DS}=0$。

所以在无漏电的理想模型中，稳定后的上升沿之后，各电容电压均保持不变。

![串联电容放电、自举与保持](/q/R038/solution-vx.zh.svg)

图中比较 $r=1$、$r=2$，明确属于示例电容比。等电容时为 $6\to1.4\to4.4\,\mathrm V$，随后保持 4.4 V；大电容比示例为 $6\to0\to3\,\mathrm V$，随后保持 3 V。独立子图区分有限时间放电曲线与之后稳定再阶跃的近似，不擅定脉宽。

### 5. 参数与模型边界

初始 3 V 电容电压在低电平阶段已经变化，不能在 $t_1$ 重新施加而推出 9 V 峰值。有限等待时间仍有残余电流，精确平坦段采用 H1 所要求的阶跃前已稳定假设。

采用表中 $\lambda=0.1\,\mathrm{V^{-1}}$ 时，各导通区电流乘 $1+\lambda d$。例如初始电流由 $(2.645\,\mathrm{V^2})\mu_nC_{ox}(W/L)$ 变为 $(4.232\,\mathrm{V^2})\mu_nC_{ox}(W/L)$。此正因子改变时间规律，不改变理想电容比分界和零电流极限；图中采用 $\lambda=0$。

实际栅体、漏体电容会提供额外电容通路，通常改变 +3 V 自举幅度；漏电会改变长期保持。题目未给完整数值瞬态所需的器件尺寸、结几何、电容数值及输入边沿。

**常见错误：** 放电时把浮置栅极当作固定 3 V。

**常见错误：** 用阶跃后的体效应阈值，计算此前源极接地时已经发生的放电。

**常见错误：** 把所有零电流保持都称为截止；大电容比分支可能是沟道开启但漏源电压为零。
