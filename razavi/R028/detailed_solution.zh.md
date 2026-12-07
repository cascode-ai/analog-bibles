
# 详细步骤 - R028

**思路：** 两个电容和 MOS 源极均有接地回路。电流源把电荷从 X 转移到栅节点，MOS 另提供 X 到地的电流通路。

### 拓扑、符号与初始条件

令 $V_G$ 为 $C_2$ 上极板电压。图中 $I_X$ 箭头包含 $I_1$ 和 MOS 漏电流 $I_D$。理想电容、忽略栅电流且正电流源满足顺从时：

$$C_2\frac{dV_G}{dt}=I_1,\qquad
C_1\frac{dV_X}{dt}=-(I_1+I_D),\qquad
I_X=I_1+I_D=-C_1\frac{dV_X}{dt}.$$

由电容的初始电压得到

$$V_X(0)=1\,\mathrm V,\qquad V_G(0)=3\,\mathrm V,\qquad
V_G(t)=3\,\mathrm V+\frac{I_1}{C_2}t.$$

定义 $\beta=\mu_nC_{ox}(W/L)$，采用 $V_{TH}=0.7\,\mathrm V$、$\lambda=0.1\,\mathrm{V^{-1}}$。源体均接地，体偏压为零。由表中迁移率和氧化层厚度，取 $C_{ox}\simeq3.9\varepsilon_0/\mathrm{TOX}$ 得 $\mu_nC_{ox}\approx134.3\,\mu\mathrm{A/V^2}$。题目未给晶体管尺寸。

### 工作区与控制方程

初始 $V_{DS}=1\,\mathrm V$、$V_{OV}=V_{GS}-V_{TH}=2.3\,\mathrm V$。由于 $0<V_{DS}<V_{OV}$，NMOS 从一开始就在线性区导通。

在 $V_X\ge0$ 内，正 $I_1$ 使 $V_X$ 下降、$V_G$ 上升，所以直到过零始终满足 $V_X<V_{OV}$。采用带一级模型调制因子的线性区平方律。

$$I_D=\beta\left[\left(2.3\,\mathrm V+\frac{I_1t}{C_2}\right)V_X-\frac{V_X^2}{2}\right](1+\lambda V_X).$$

代入 X 节点 KCL：

$$C_1\dot V_X=-I_1-
\beta\left[\left(2.3\,\mathrm V+\frac{I_1t}{C_2}\right)V_X-\frac{V_X^2}{2}\right](1+\lambda V_X).$$

初始沟道电流和测量支路电流为

$$I_D(0)=\beta\left[(2.3\,\mathrm V)(1.0\,\mathrm V)-\frac{(1.0\,\mathrm V)^2}{2}\right](1.10)
 =(1.98\,\mathrm{V^2})\beta,\qquad
I_X(0)=I_1+(1.98\,\mathrm{V^2})\beta.$$

给定参数后，微分方程和初值确定瞬态。过零前 $I_D\ge0$，因此 $\dot V_X\le-I_1/C_1$。若电流源维持恒流，$V_X$ 最迟在 $C_1V_X(0)/I_1$ 时降到零。

### 可复算示例与边界

取 $I_1=0.1\,\mathrm{mA}$、$\beta=1\,\mathrm{mA/V^2}$、$C_1=C_2=1\,\mathrm{pF}$。采用 ns、mA、pF 时，$1\,\mathrm{mA}/1\,\mathrm{pF}=1\,\mathrm{V/ns}$。于是 $I_X(0)=2.08\,\mathrm{mA}$、$\dot V_X(0)=-2.08\,\mathrm{V/ns}$。RK4 积分给出首次过零 $t_0=1.402916\,\mathrm{ns}$，此时 $I_D=0$、$I_X=I_1=0.1\,\mathrm{mA}$、$\dot V_X=-0.1\,\mathrm{V/ns}$。

![V_X 正电位瞬态](/q/R028/solution-voltage.zh.svg)

![X 总支路电流](/q/R028/solution-current.zh.svg)

![过零附近电流](/q/R028/solution-current-tail.zh.svg)

### 电流曲线对参数的依赖

电流源维持恒流时，栅压上升会在固定 $V_X$ 下增大沟道电流，$V_X$ 下降会在固定栅压下减小沟道电流。对线性区电流用链式法则求导，得到

$$
\frac{d I_X}{dt}
 =\frac{\partial I_D}{\partial V_G}\frac{I_1}{C_2}
 +\frac{\partial I_D}{\partial V_X}\dot V_X,\qquad
\frac{\partial I_D}{\partial V_G}=\beta V_X(1+\lambda V_X),
$$

$$
\frac{\partial I_D}{\partial V_X}
 =\beta\left[(V_{OV}-V_X)(1+\lambda V_X)
       +\lambda(V_{OV}V_X-V_X^2/2)\right].
$$

栅压变化项非负，导通区间内漏压变化项为负。图示参数下，初始斜率为 $-3.2388\,\mathrm{mA/ns}$，数值解下降至 $I_1$。其余参数固定、取 $C_2=0.02\,\mathrm{pF}$ 时，初始斜率为 $+2.1512\,\mathrm{mA/ns}$。过零时栅压变化项为零，斜率为 $-\beta V_{OV} I_1/C_1<0$。因此，电压始终下降，而电流的初始斜率可随参数改变。

### 所画模型之外

理想栅压斜坡要求电流源在变化的 $V_X-V_G$ 两端电压下满足顺从。示例假定其在 $0\le t\le t_0$ 内成立，实际电流源可能更早失去顺从。$V_X<0$ 后，接地体端的漏体结正偏，有效源漏定义也改变。$t_0$ 之后的灰色区间需要结模型和电流源的顺从特性才能确定波形。
