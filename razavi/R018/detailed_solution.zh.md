# 详细步骤 - R018

**思路：** 确认输出端为源极，低输入时使用完整线性区负载方程，再求饱和区支路及计入体效应的输出上界。题目未给出 $R_1$ 与器件尺寸，需保留对 $\beta R_1$ 的依赖。

### 1. 源极电压、体效应与负载

电流从 $V_{in}$ 经 $M_1$ 流入 $R_1$，因此 $0\le V_{out}\le V_{in}$；电位较低的输出端为源极。衬底接地，两个扩散区与衬底之间的结均无正向偏置。

$$V_{GS}=3\ \mathrm{V}-V_{out},\qquad V_{DS}=V_{in}-V_{out},\qquad V_{SB}=V_{out}.$$

阈值公式为

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{out}}-\sqrt{2|\phi_F|}\right),$$

其中 $V_{TH0}=0.7\ \mathrm{V}$，$\gamma=0.45\ \mathrm{V^{1/2}}$，$2|\phi_F|=0.9\ \mathrm{V}$。定义 $\beta=\mu_n C_{ox}(W/L)$、$k=\beta R_1$。忽略栅极电流，采用题给 $\lambda=0.1\,\mathrm{V^{-1}}$。在输出节点有 $I_D=V_{out}/R_1$。

### 2. 线性区段与初始斜率

线性区平方律与输出节点 KCL 给出

$$\frac{V_{out}}{R_1}=I_D=\beta\left[(V_{GS}-V_{TH})V_{DS}-\frac{V_{DS}^2}{2}\right](1+\lambda V_{DS}).$$

由 $V_{DS}<V_{GS}-V_{TH}$，得 $V_{in}<3\ \mathrm{V}-V_{TH}(V_{out})$。使用完整线性区电流方程：

$$\frac{V_{out}}{R_1}=\beta\left[(3\ \mathrm{V}-V_{out}-V_{TH})(V_{in}-V_{out})-\frac{(V_{in}-V_{out})^2}{2}\right][1+\lambda(V_{in}-V_{out})].$$

原点处 $V_{out}=0$。当 $V_{DS}\ll V_{GS}-V_{TH}$ 时，$R_{on}\approx[\beta(3\ \mathrm{V}-V_{out}-V_{TH})]^{-1}$，得 $V_{out}\approx V_{in}R_1/(R_1+R_{on})$。在原点求导，得

$$\left.\frac{dV_{out}}{dV_{in}}\right|_0=\frac{\beta R_1(3\ \mathrm{V}-V_{TH0})}{1+\beta R_1(3\ \mathrm{V}-V_{TH0})}.$$

只有 $\beta R_1(2.3\ \mathrm{V})$ 足够大时，斜率才接近一。输出上升时，过驱动减小、阈值升高；输出保持低于输入，并逐渐弯向缓慢上升的饱和支路。靠近边界时，小漏源电压的电阻近似失效，应使用完整方程。


### 3. 饱和支路、平滑转折与上界

记 $x=V_{in}$、$y=V_{out}$、$u=3\,\mathrm V-y-V_{TH}(y)$、$d=x-y$。在 $d\ge u>0$ 时，负载方程为

$$y=\frac{k}{2}u^2(1+\lambda d),\qquad
u=\sqrt{\frac{2y}{k[1+\lambda(x-y)]}}>0.$$

边界满足 $d_k=u_k$，因此 $x_k=3\,\mathrm V-V_{TH}(y_k)$、$y_k=ku_k^2(1+\lambda u_k)/2$。线性区与饱和区电流公式在这里的一阶偏导相同，故有限 $k$ 传输曲线的斜率连续。饱和区令 $\eta=dV_{TH}/dy$，有

$$\frac{dy}{dx}=
\frac{k\lambda u^2/2}{1+ku(1+\eta)(1+\lambda d)+k\lambda u^2/2}>0.$$

因此转折处斜率非零。水平平台需要 $\lambda=0$，与本题模型不符。

只有 $k\to\infty$ 时过驱动才趋于零。极限输出 $y_*$ 满足

$$3\,\mathrm V-y_*=0.7\,\mathrm V+
(0.45\,\mathrm{V^{1/2}})\left[\sqrt{0.9\,\mathrm V+y_*}-\sqrt{0.9\,\mathrm V}\right].$$

令 $z=\sqrt{0.9\,\mathrm V+y_*}$ 可化为二次方程，取正根得 $y_*=1.965197\,\mathrm V$。有限负载的输出始终低于此上界。转折输入在 $1.965197$ 至 $2.3\,\mathrm V$ 之间。不计体效应时，极限上界为 $2.3\,\mathrm V$。

### 4. 数值复核与曲线

题目未给 $R_1$ 和 $W/L$，下表仅为参数示例。

| k (V⁻¹) | V_in,k (V) | V_out,k (V) | V_out(3 V) (V) |
|---|---|---|---|
| 1 | 2.12692 | 0.87772 | 0.90184 |
| 10 | 2.03020 | 1.49705 | 1.51422 |
| 100 | 1.98754 | 1.79958 | 1.80686 |

对 $k=10\,\mathrm{V^{-1}}$，在 $x=1\,\mathrm V$ 用完整线性区方程得 $y=0.92115\,\mathrm V$。边界处 $u_k=0.53315\,\mathrm V$，代入 $ku_k^2(1+0.1u_k)/2=1.49705\,\mathrm V$。转折斜率为 $0.01876\,\mathrm{V/V}$，$y(3\,\mathrm V)=1.51422\,\mathrm V$。

![随输入电压变化的传输曲线](/q/R018/solution-transfer.zh.svg)

虚线强器件极限 $\min(x,y_*)$ 保留理想尖角。有限参数曲线以已推导的负载相关斜率起步，平滑转折后在饱和区继续略微上升。
