# 详细步骤 - R020

**思路：** 联立源极 KCL 与体效应公式。图示输出是差分栅源电压，而非源极对地电压。

### 模型与电流平衡

栅漏均接 $V_{DD}=3\,\mathrm V$，虚线将体端接到 $x=V_{in}$。令 $y=V_{out}=V_{GS}=V_{DS}$、$V_S=3\,\mathrm V-y$、$b=V_{SB}=3\,\mathrm V-y-x$。定义 $\beta=\mu_nC_{ox}(W/L)$ 和恒定参数 $C=2I_1/\beta$，其单位为 $\mathrm{V^2}$。忽略栅极电流与反偏结漏电。

源极 KCL 为 $I_D+I_{BS}=I_1$，$I_{BS}$ 正方向为从体端流向源极。在 $b\ge0$ 时，$I_{BS}$ 可忽略，导通的二极管连接 NMOS 饱和。采用 $\lambda=0.1\,\mathrm{V^{-1}}$：

$$I_1=\frac{\beta}{2}[y-V_{TH}(b)]^2(1+\lambda y),\qquad
V_{TH}(b)=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})[\sqrt{0.9\,\mathrm V+b}-\sqrt{0.9\,\mathrm V}].$$

取正过驱动根：

$$u=y-V_{TH}(b)=\sqrt{\frac{C}{1+\lambda y}}>0.$$

因此 $\sqrt C$ 是固定偏置参数，实际过驱动 $u$ 随输出变化。每个解还要求电流源在 $V_S=3\,\mathrm V-y$ 处满足顺从条件；题目未给最低顺从电压。

### 导数与零体偏点

令 $\eta=dV_{TH}/db=\gamma/(2\sqrt{0.9\,\mathrm V+b})$。对 $y=V_{TH}(3\,\mathrm V-y-x)+u(y)$ 求导：

$$u_y=-\frac{\lambda u}{2(1+\lambda y)},\qquad
\frac{dy}{dx}=-\frac{\eta}{1+\eta+\lambda u/[2(1+\lambda y)]}.$$

输入增大时曲线下降。$b$ 减小使 $\eta$ 增大，在此支路上斜率越来越负。零体偏时求解

$$(y_0-0.7\,\mathrm V)^2(1+\lambda y_0)=C,\quad y_0>0.7\,\mathrm V,\qquad x_0=3\,\mathrm V-y_0.$$

暂不计顺从限制，零偏点落在扫描内需要 $y_0\le3\,\mathrm V$，等价于 $C\le6.877\,\mathrm{V^2}$。

### 示例与模型边界

保留原偏置比 $C=0.04\,\mathrm{V^2}$，不再把 0.2 V 当作恒定过驱动。数值求根得：

| $x$（V） | $y$（V） | $dy/dx$（V/V） |
|---|---|---|
| 0 | 1.20131 | −0.11958 |
| 1 | 1.07164 | −0.14162 |
| 2.10836 | 0.89164 | −0.19035 |

例如零偏处，$(0.89164-0.7)^2(1+0.1\times0.89164)\,\mathrm{V^2}\approx0.04\,\mathrm{V^2}$。图中仅将隐式方程采样到该点。

![栅源输出电压随体端输入变化](/q/R020/solution-r020.zh.svg)

$x>x_0$ 时，相连支路使源体结正偏。$I_{BS}$ 不可忽略后，$I_D=I_1-I_{BS}$，不能继续使用恒沟道电流方程。$x\le3\,\mathrm V$，故漏体结始终未正偏。题目缺少结参数和电流源顺从范围，灰区不作定量预测。若结承担几乎全部 $I_1$ 且正向压降 $V_F$ 近似固定，则有条件地得到 $y\approx3\,\mathrm V-x+V_F$、斜率接近 −1；其起点及 $V_F$ 都不能由题给数据确定。
