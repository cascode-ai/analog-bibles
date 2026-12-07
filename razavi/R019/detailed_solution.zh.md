# 详细步骤 - R019

**思路：** 由负载电流平衡求传输曲线，并按输入决定的体偏压计算阈值。

### 端电压与体效应

令 $I_{SD}$ 为由源极流向漏极的正向沟道电流。忽略栅极和结漏电，输出节点 KCL 为

$$I_{SD}=\frac{V_{out}}{R_1}.$$

在 $0\le V_{in}\le V_{DD}$ 内，若输出为负，沟道和电阻都会向输出节点供电。若输出高于 $V_{in}$，二者均无法向该节点供电。因此 $0\le V_{out}\le V_{in}$，电位较高的输入端为 PMOS 源极。图中栅极固定在 $1\,\mathrm{V}$，题干给出 n 阱接 $V_{DD}=3\,\mathrm{V}$。

$$V_{SG}=V_{in}-1\,\mathrm{V},\qquad V_{SD}=V_{in}-V_{out},\qquad V_{BS}=V_{DD}-V_{in}.$$

源极和漏极与 n 阱之间的结均为零偏或反偏。采用 $\lambda=0.2\,\mathrm{V^{-1}}$ 的长沟道平方律模型，阈值幅度为

$$|V_{TH}|=|V_{TH0}|+\gamma\left(\sqrt{2|\phi_F|+V_{BS}}-\sqrt{2|\phi_F|}\right).$$

其中 $|V_{TH0}|=0.8\,\mathrm{V}$、$\gamma=0.4\,\mathrm{V}^{1/2}$、$2|\phi_F|=0.8\,\mathrm{V}$。随 $V_{in}$ 升高，$V_{BS}$ 减小，$|V_{TH}|$ 也随之降低。

定义 $\beta_p=\mu_pC_{ox}(W/L)$、$k=\beta_pR_1$，单位分别为 $\mathrm{A/V^2}$、$\mathrm{V^{-1}}$。


### 截止区与饱和区

记 $x=V_{in}$、$y=V_{out}$、$t(x)=|V_{TH}(x)|$、$u=x-1\,\mathrm V-t(x)$、$d=x-y$。$u$ 随输入升高，唯一开启点由 $u=0$ 决定，得 $x_{on}=1.9816186\,\mathrm V$。低于该值时 $y=0$。沟道长度调制不改变这个零电流点。

刚开启时器件饱和，$d\ge u>0$。输出节点 KCL 给出

$$y=\frac{k}{2}u^2[1+\lambda(x-y)]
=\frac{A(1+\lambda x)}{1+\lambda A},\qquad A=\frac{k u^2}{2}.$$

此支路要求 $y\le1\,\mathrm V+t(x)$。求导得

$$\frac{dy}{dx}=\frac{ku u'(1+\lambda d)+\lambda A}{1+\lambda A}.$$

开启点斜率为零，此后为正。平方律因子针对过驱动，额外的调制因子还依赖漏源电压。

### 边界与线性区

在 $d=u$ 时，$y=1\,\mathrm V+t$，且

$$k=\frac{2(1\,\mathrm V+t)}{u^2(1+\lambda u)}.$$

这个边界 $k$ 随输入升高而减小。在 $x=3\,\mathrm V$ 时，$t=0.8\,\mathrm V$、$u=1.2\,\mathrm V$，故

$$k_{crit}=\frac{1.8\,\mathrm V}{(0.72\,\mathrm{V^2})(1+0.2\times1.2)}
=2.016129\,\mathrm{V^{-1}}.$$

$k<k_{crit}$ 时导通部分始终饱和，等号时边界位于 3 V；其终点为

$$y(3\,\mathrm V)=\frac{(0.72\,\mathrm{V^2})k(1+0.2\times3)}
{1+(0.2\,\mathrm{V^{-1}})(0.72\,\mathrm{V^2})k}.$$

$k>k_{crit}$ 时越过边界后求解线性区负载方程：

$$y=k(ud-d^2/2)(1+\lambda d),\qquad 0<d<u.$$

在 $d=u$ 时，两区电流均为 $ku^2(1+\lambda u)/2$，对 $d$ 的偏导均为非零的 $k\lambda u^2/2$，对 $u$ 的偏导也相同，故传输斜率连续。$k$ 较大时，小 $d$ 下的沟道电阻约为 $1/(\beta_pu)$，使 $y$ 从下方接近 $x$。

### 数值复核与曲线

$k=1\,\mathrm{V^{-1}}$ 时，$y(3\,\mathrm V)=1.00699\,\mathrm V$，器件保持饱和。$k=10\,\mathrm{V^{-1}}$ 时，$y(2.25\,\mathrm V)=0.63480\,\mathrm V$，位于饱和区；边界为 $(x_k,y_k)=(2.48451,1.90101)\,\mathrm V$。线性区方程给出 $y(2.75\,\mathrm V)=2.44075\,\mathrm V$、$y(3\,\mathrm V)=2.75623\,\mathrm V$。各点均满足所用工作区的不等式。

![PMOS 传输曲线](/q/R019/solution-r019.zh.svg)
