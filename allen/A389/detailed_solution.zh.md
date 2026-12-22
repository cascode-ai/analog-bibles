# 详细步骤 - A389

单一主极点由输出电阻和负载决定。为判断是线性响应还是压摆，把线性响应所要求的最大斜率与折叠式共源共栅结构能提供的压摆率比较，再用相应的模型计算延迟。

### 第 1 步 — 主极点

其余极点都很远，响应只由输出节点决定：

$$
p_1=-\frac1{R_{out}C_L}=-\frac1{(7.44\ \mathrm{M\Omega})(5\ \mathrm{pF})}=-\frac1{37.2\ \mu\mathrm s}=-2.69\times10^4\ \mathrm{rad/s},
\qquad f_1=\frac{|p_1|}{2\pi}=4.28\ \mathrm{kHz}.
$$

### 第 2 步 — 可提供的压摆率

在折叠式共源共栅结构中，n 沟道输入对的漏极电流在两个折叠节点处从 p 沟道折叠电流源 $I_4=I_5=125\ \mu$A 中减去。大差分输入把全部尾电流 $I_3=100\ \mu$A 导引到一侧，因此一个共源共栅支路流过 $125\ \mu\mathrm A$，另一个流过 $125-100=25\ \mu$A。共源共栅电流镜负载把这一不平衡转换为任一方向上 $I_3=100\ \mu$A 的输出电流：

$$
SR=\frac{I_3}{C_L}=\frac{100\ \mu\mathrm A}{5\ \mathrm{pF}}=20\ \mathrm{V/\mu s}.
$$

即使按最悲观的理解，只由电流不足支路的 25 µA 驱动负载，也有 5 V/µs。

### 第 3 步 — 10 mV 阶跃下是线性还是压摆

从任一输出极限电平（例如 $V_{OL}=0.5\ \mathrm V$）出发，在 $10\ \mathrm{mV}$ 输入阶跃下，线性单极点输出变化量为 $\Delta v_{out}(t)=A_v(0)V_{in}(1-e^{-t/\tau})$（$\tau=37.2\ \mu$s），在 $t=0$ 时斜率最大：

$$
\left.\frac{dv_{out}}{dt}\right|_{\max}=A_v(0)V_{in}|p_1|=\frac{A_v(0)V_{in}}{\tau}=\frac{(3678)(10\ \mathrm{mV})}{37.2\ \mu\mathrm s}=0.989\ \mathrm{V/\mu s}\approx0.99\ \mathrm{V/\mu s}.
$$

在 $C_L=5\ \mathrm{pF}$ 上产生该斜率只需电流

$$
I_{\mathrm{req}}=C_L\left.\frac{dv_{out}}{dt}\right|_{\max}=\frac{A_v(0)V_{in}}{R_{out}}=\frac{(3678)(10\ \mathrm{mV})}{7.44\ \mathrm{M\Omega}}=4.94\ \mu\mathrm A,
$$

远小于可用的 $100\ \mu\mathrm A$（也远小于 $25\ \mu\mathrm A$），因此响应是线性的（不发生压摆）。

### 第 4 步 — 传播延迟

分辨率为 $V_{in}(\min)=1.5\ \mathrm V/3678=0.408$ mV，故输入阶跃是分辨率的 $k=V_{in}/V_{in}(\min)=24.52$ 倍。输出要到达中点（$1.25\ \mathrm V$），须移动其摆幅的一半 $0.75\ \mathrm V$，占未限幅最终变化量 $A_v(0)V_{in}=36.78\ \mathrm V$ 的 $1/(2k)$：

$$
1-e^{-t_p/\tau}=\frac{1}{2k}
\quad\Rightarrow\quad
t_p=\tau\ln\frac{2k}{2k-1}=(37.2\ \mu\mathrm s)\ln\frac{49.04}{48.04}=(37.2\ \mu\mathrm s)(0.02060)=0.766\ \mu\mathrm s\approx0.77\ \mu\mathrm s .
$$

由于只用到指数曲线的前 2.04%，斜率几乎不变，$t_p\approx0.75\ \mathrm V/(0.989\ \mathrm{V/\mu s})=0.76\ \mu$s 也印证了这一结果。
