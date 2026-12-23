# 详细步骤 - A404

输入对向输出节点注入正比于 $\Delta V_{in}$ 的电流，交叉耦合负载 M3–M4 则对输出差进行再生。在反对称半电路上列一个 KCL 方程，得到带右半平面极点的一阶方程；对零初始差下的阶跃输入求解，即得时间响应和延迟。

### 第 1 步 — 差模 KCL

设电路对称匹配（$g_{m1}=g_{m2}$、$g_{m3}=g_{m4}$ 且 $C_1=C_2=C$），且四只晶体管在平衡工作点附近均工作于饱和区。由反对称性，尾节点为交流地，$v_{o1}=-\Delta V_{out}/2$，$v_{o2}=+\Delta V_{out}/2$，$v_{gs1}=\Delta V_{in}/2$。在节点 $v_{o1}$ 处，小信号电流经 $C_1=C$ 流出并流入 M1 漏极（$g_{m1}\Delta V_{in}/2$）；PMOS 管 M3 的源极接交流地（$V_{DD}$）、栅极接 $v_{o2}$，故 $v_{sg3}=-v_{o2}$，M3 向 $v_{o1}$ 注入电流 $i_{sd3}=-g_{m3}v_{o2}$。忽略输出电导：

$$
sC\,v_{o1}+g_{m1}\frac{\Delta V_{in}}{2}=-g_{m3}v_{o2}
\quad\Rightarrow\quad
sC\,\Delta V_{out}=g_{m3}\Delta V_{out}+g_{m1}\Delta V_{in},
$$

$$
\Delta V_{out}(s)=\frac{g_{m1}}{sC-g_{m3}}\,\Delta V_{in}(s).
$$

（等价地，分别对 $v_{o1}$ 与 $v_{o2}$ 列 KCL 后相减，可消去任意共模尾电压 $v_{\mathrm{tail}}$，得到相同的差模方程。）$s=+g_{m3}/C$ 处的极点位于右半平面：交叉耦合对发生再生。

### 第 2 步 — 阶跃响应

对 $t=0$ 施加的阶跃输入 $\Delta V_{in}(s)=\Delta V_{in}/s$，且电容初始无电荷差（$\Delta V_{out}(0^-)=0$），部分分式分解得

$$
\Delta V_{out}(s)=\frac{g_{m1}}{g_{m3}}\Delta V_{in}\left[\frac{1}{s-g_{m3}/C}-\frac{1}{s}\right]
\quad\Rightarrow\quad
\Delta V_{out}(t)=\frac{g_{m1}}{g_{m3}}\Delta V_{in}\left(e^{t/\tau_L}-1\right),\qquad \tau_L=\frac{C}{g_{m3}}\quad (t\ge 0),
$$

该式在输出钳位到 $V_{OH}$、$V_{OL}$ 之前的线性小信号区内有效。$t$ 较小时它退化为 $\Delta V_{out}\approx(g_{m1}\Delta V_{in}/C)\,t$，即输入电流给 $C$ 充电；$t$ 超过 $\tau_L$ 后，指数再生占主导。

### 第 3 步 — 数值

$$
\tau_L=\frac{1\ \mathrm{pF}}{100\ \mu\mathrm S}=10\ \mathrm{ns},\qquad \frac{g_{m1}}{g_{m3}}=\frac{1\ \mathrm{mS}}{100\ \mu\mathrm S}=10 .
$$

### 第 4 步 — 传播延迟

令 $|\Delta V_{out}(t_p)|=0.5(V_{OH}-V_{OL})$，代入 $\Delta V_{in}=0.01(V_{OH}-V_{OL})$：

$$
10\,(0.01)(V_{OH}-V_{OL})\left(e^{t_p/\tau_L}-1\right)=0.5(V_{OH}-V_{OL})
\quad\Rightarrow\quad
e^{t_p/\tau_L}=6,
$$
$$
t_p=\tau_L\ln 6=(10\ \mathrm{ns})(1.7918)\approx 17.9\ \mathrm{ns}.
$$

这里 $-1$ 项不可忽略：输出从零开始，输入必须先建立起不平衡；若去掉 $-1$，将得到 $\tau_L\ln 5\approx 16.1\ \mathrm{ns}$。
