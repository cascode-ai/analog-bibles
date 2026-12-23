# 详细步骤 - R531

**思路。** 根据剩余误差衰减的快慢，从 [图 1](b) 的指数建立尾段提取闭环时间常数。再由运放参数按单极点闭环带宽 $(1 + \beta A_0)f_{p1}$ 预测时间常数，并利用稳态输出终值修正实际环路增益（loop gain），最后将二者对比。

### 第 1 步 — 波形显示了什么

在 $t = 0$ 加入 $25\ \mathrm{mV}$ 差分输入阶跃后，差分输出在约 $0.5\ \mathrm{ns}$ 内迅速跳变到约 $60\text{–}63\ \mathrm{mV}$，随后沿一条平滑的指数曲线趋近终值 $V_{\mathrm{final}} = 98.82\ \mathrm{mV}$，约 $10\ \mathrm{ns}$ 后基本建立完毕；$t = 20\ \mathrm{ns}$ 处的下降沿与之镜像对称（且在 $t = 20\ \mathrm{ns}$ 瞬间可见由反极性电容馈通引起的略高于 $100\ \mathrm{mV}$ 的微小上冲尖峰）。终值接近理想值 $25\ \mathrm{mV} \times C_1/C_2 = 25 \times 4 = 100\ \mathrm{mV}$。建立精度由其后的慢指数尾段决定，下面提取它的时间常数 $\tau$。

### 第 2 步 — 由局部放大图求时间常数

沿单指数建立尾段，剩余误差为 $e(t) = V_{\mathrm{final}} - V_{\mathrm{out}}(t) = e_0\,e^{-t/\tau}$，故 $\ln e(t)$ 以斜率 $-1/\tau$ 线性下降。采用题给终值 $V_{\mathrm{final}} = 98.82\ \mathrm{mV}$，从 [图 1](b) 读取数据如下：

| $t\ (\mathrm{ns})$ | $V_{\mathrm{out}}\ (\mathrm{mV})$ | $e\ (\mathrm{mV})$ | $\ln(e / 1\ \mathrm{mV})$ |
|---|---|---|---|
| $5.0$ | $96.96$ | $1.86$ | $0.62$ |
| $6.0$ | $97.89$ | $0.93$ | $-0.07$ |
| $7.0$ | $98.35$ | $0.47$ | $-0.76$ |
| $8.0$ | $98.59$ | $0.23$ | $-1.47$ |
| $9.0$ | $98.71$ | $0.11$ | $-2.21$ |

误差大约每纳秒减半（$1.86 \to 0.93 \to 0.47 \to 0.23 \to 0.11$）。在 $5.0$ 到 $9.0\ \mathrm{ns}$ 之间（保留未舍入对数 $\ln 1.86 = 0.621$、$\ln 0.11 = -2.207$），

$$\frac{-2.207 - 0.621}{9.0 - 5.0}\ \mathrm{ns}^{-1} = -0.707\ \mathrm{ns}^{-1}
\quad\Longrightarrow\quad
\tau = \frac{1}{0.707\ \mathrm{ns}^{-1}} \approx 1.41\ \mathrm{ns}.$$

**网格线两点验算。** 直接读取曲线与 [图 1](b) 水平网格线的交点可避免 $9\ \mathrm{ns}$ 附近极小误差带来的灵敏度：$V_{\mathrm{out}} = 97.00\ \mathrm{mV}$（$e = 1.82\ \mathrm{mV}$）对应 $t \approx 5.03\ \mathrm{ns}$，$V_{\mathrm{out}} = 98.50\ \mathrm{mV}$（$e = 0.32\ \mathrm{mV}$）对应 $t \approx 7.56\ \mathrm{ns}$：

$$\tau = \frac{7.56 - 5.03}{\ln(1.82 / 0.32)}\ \mathrm{ns} = \frac{2.53}{\ln 5.69}\ \mathrm{ns} = \frac{2.53}{1.74}\ \mathrm{ns} \approx 1.45\ \mathrm{ns}.$$

**建立时间（settling time）验算。** 曲线在 $t \approx 5.92\ \mathrm{ns}$ 处进入 $1\%$ 误差带（$0.99 \times 98.82 = 97.83\ \mathrm{mV}$）。对于从 $0$ 开始的纯单极点阶跃，$1\%$ 建立需要 $\ln 100 \approx 4.61$ 个时间常数，由此得 $\tau \approx 5.92 / 4.61 \approx 1.29\ \mathrm{ns}$（$\approx 1.3\ \mathrm{ns}$）。该值略偏低，因为快速初始跳变已先消除了部分误差（将慢指数反向外推至 $t = 0$ 得 $e_0 \approx 60\ \mathrm{mV}$ 而非 $98.82\ \mathrm{mV}$，于是 $1.45\ \mathrm{ns} \times \ln(60/0.99) \approx 5.95\ \mathrm{ns}$）。

**观测值：** $\tau_{\mathrm{obs}} \approx 1.4\text{–}1.45\ \mathrm{ns}$，对应闭环带宽

$$f_{-3\mathrm{dB,obs}} = \frac{1}{2\pi\tau_{\mathrm{obs}}} = \frac{1}{2\pi \times (1.41\text{–}1.45\ \mathrm{ns})} \approx 110\text{–}113\ \mathrm{MHz}.$$

### 第 3 步 — 电容放大器的反馈系数

利用差分对称性取奇模半边电路（half circuit）。将输入置零以求环路返回比时，运放输出经由 $C_2$ 与 $C_1 + C_{in}$ 构成的电容分压器反馈到运放反相输入端：

$$\beta = \frac{C_2}{C_1 + C_2 + C_{in}} = \frac{0.25\ \mathrm{pF}}{1 + 0.25 + 0.05\ \mathrm{pF}} = \frac{0.25}{1.30} = \frac{5}{26} \approx 0.1923.$$

对应的噪声增益（noise gain）为 $1/\beta = 5.2$，而理想闭环信号增益为 $C_1/C_2 = 4$。

### 第 4 步 — 由 $f_{p1} = 1.7\ \mathrm{MHz}$ 预测时间常数

对于处于反馈系数为 $\beta$ 的负反馈环路中的单主极点运放 $A(s) = A_0 / (1 + s/\omega_{p1})$，闭环极点位于 $(1 + \beta A_0)f_{p1}$。取设计增益 $A_0 = 500$ 与未舍入的 $\beta = 5/26$：

$$
\begin{aligned}
\beta A_0 &= \frac{5}{26} \times 500 = 96.15,\\
f_{-3\mathrm{dB,pred}} &= (1 + 96.15) \times 1.7\ \mathrm{MHz} = 165.2\ \mathrm{MHz} \approx 165\ \mathrm{MHz},\\
\tau_{\mathrm{pred}} &= \frac{1}{2\pi \times 165.2\ \mathrm{MHz}} = 0.964\ \mathrm{ns} \approx 0.96\ \mathrm{ns}.
\end{aligned}
$$

（若略去“$1 +$”直接用 $\beta A_0 f_{p1}$，则得 $163.5\ \mathrm{MHz}$ 和 $0.97\ \mathrm{ns}$。）

### 第 5 步 — 由终值修正环路增益

在开环直流增益 $A_0$ 有限时（纯电容反馈网络在直流下不给输出端带来负载），闭环直流增益为

$$\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}} = \frac{C_1}{C_2} \cdot \frac{1}{1 + \dfrac{1}{\beta A_0}}.$$

等价地，精确相对增益误差为 $\varepsilon = 1 - \dfrac{V_{\mathrm{final}}}{V_{\mathrm{ideal}}} = \dfrac{1}{1 + \beta A_0}$。将实测终值 $V_{\mathrm{final}} = 98.82\ \mathrm{mV}$ 与理想值 $100\ \mathrm{mV}$ 比较：

$$\varepsilon = 1 - \frac{98.82}{100} = 0.0118 = 1.18\%
\quad\Longrightarrow\quad
1 + \beta A_0 = \frac{1}{0.0118} = 84.75,\qquad \beta A_0 = 83.75.$$

因此实际开环直流增益为 $A_0 = 83.75 / (5/26) \approx 435$（略低于设计目标 $500$；若用近似关系 $\varepsilon \approx 1/(\beta A_0)$ 则得 $\beta A_0 \approx 84.75$、$A_0 \approx 441$），由此得到

$$f_{-3\mathrm{dB,pred}} = 84.75 \times 1.7\ \mathrm{MHz} = 144.1\ \mathrm{MHz} \approx 144\ \mathrm{MHz},\qquad \tau_{\mathrm{pred}} = \frac{1}{2\pi \times 144.1\ \mathrm{MHz}} = 1.105\ \mathrm{ns} \approx 1.10\ \mathrm{ns}.$$

### 第 6 步 — 比较与解释

| 情形 | 闭环带宽 | $\tau$ |
|---|---|---|
| 预测值，$A_0 = 500$，$f_{p1} = 1.7\ \mathrm{MHz}$ | $165\ \mathrm{MHz}$ | $0.96\ \mathrm{ns}$ |
| 预测值，$A_0 \approx 435$（由终值推得） | $144\ \mathrm{MHz}$ | $1.10\ \mathrm{ns}$ |
| 观测值（[图 1](b)） | $\approx 110\text{–}113\ \mathrm{MHz}$ | $\approx 1.41\text{–}1.45\ \mathrm{ns}$ |

二者在**数量级**上一致，但并不接近：放大器的建立比预测慢约 $30\text{–}50\%$（相对 $A_0 = 500$ 慢约 $1.46\text{–}1.50$ 倍，相对修正后的 $A_0 \approx 435$ 慢约 $1.28\text{–}1.31$ 倍）。反推回去，观测到的带宽意味着等效开环主极点为

$$f_{p1,\mathrm{eff}} = \frac{f_{-3\mathrm{dB,obs}}}{1 + \beta A_0} \approx \frac{110\text{–}113\ \mathrm{MHz}}{84.75\ \text{至}\ 97.15} \approx 1.13\text{–}1.33\ \mathrm{MHz} \quad (\approx 1.1\text{–}1.3\ \mathrm{MHz}),$$

而不是 $1.7\ \mathrm{MHz}$。可能的物理原因包括：
- $1.7\ \mathrm{MHz}$ 本身只是一个估计值（例如按 $C_C$ 缩放得到）；实际的开环主极点可能更低。
- 实际的开环直流增益低于 $500$（$A_0 \approx 435$，第 5 步），仅这一项就使 $\tau_{\mathrm{pred}}$ 从 $0.96\ \mathrm{ns}$ 增至 $1.10\ \mathrm{ns}$。
- 反馈网络（$C_2$ 与 $C_1 + C_{in}$ 串联）在 $1\ \mathrm{pF}$ 负载之外给输出端引入了约 $C_{\mathrm{fb}} = C_2(C_1 + C_{in})/(C_1 + C_2 + C_{in}) \approx 0.20\ \mathrm{pF}$ 的并联电容负载；它虽几乎不改变密勒主极点 $f_{p1}$，但会使输出端次极点 $f_{p2}$ 降低约 $17\text{–}20\%$，从而偏离原定的 $R_z$–$C_C$ 零极点对消条件。
- 闭环响应并非纯单极点响应：快速跳变至约 $60\text{–}63\ \mathrm{mV}$ 的初始过程来自 $R_z$–$C_C$ 左半平面零点与次极点（nondominant pole），不完美的零极点对消使慢闭环极点偏离 $(1 + \beta A_0)f_{p1}$。（相比之下，经 $C_1$ 和 $C_2$ 的直接电容馈通仅为 $\Delta V_{\mathrm{ft}} = -25\ \mathrm{mV} \times C_1 C_2 / [(C_1 + C_{in})(C_2 + C_L) + C_2 C_L] \approx -4.0\ \mathrm{mV}$，幅值很小且与稳态输出极性相反，正是 $t = 20\ \mathrm{ns}$ 下降沿处微小正向尖峰的来源。）

### 结果

由 [图 1](b) 的指数尾段可知，剩余误差 $98.82\ \mathrm{mV} - V_{\mathrm{out}}(t)$ 大约每纳秒减半（$5.0\ \mathrm{ns}$ 时 $1.86\ \mathrm{mV}$ 至 $9.0\ \mathrm{ns}$ 时 $0.11\ \mathrm{mV}$；水平网格线交点 $97.00\ \mathrm{mV}$ 位于 $5.03\ \mathrm{ns}$、$98.50\ \mathrm{mV}$ 位于 $7.56\ \mathrm{ns}$），由此得到实测闭环时间常数 **$\tau_{\mathrm{obs}} \approx 1.4\text{–}1.5\ \mathrm{ns}$**（精确为 $1.41\text{–}1.45\ \mathrm{ns}$，闭环带宽 $\approx 110\text{–}113\ \mathrm{MHz}$；$1\%$ 建立时间 $\approx 5.9\ \mathrm{ns}$）。

单极点预测取 $\beta = C_2/(C_1 + C_2 + C_{in}) = 0.25/1.30 \approx 0.1923$，带宽为 $(1 + \beta A_0)f_{p1} \approx 97.2 \times 1.7\ \mathrm{MHz} \approx 165\ \mathrm{MHz}$，即 **$\tau_{\mathrm{pred}} \approx 0.96\ \mathrm{ns}$**（$\approx 1.0\ \mathrm{ns}$）。若采用由 $1.18\%$ 稳态增益误差推得的实际环路增益（$1 + \beta A_0 = 84.75$、$A_0 \approx 435$），则带宽为 $144\ \mathrm{MHz}$、**$\tau_{\mathrm{pred}} \approx 1.10\ \mathrm{ns}$**。

二者只是**大致**相符：放大器的建立比预测慢约 $30\text{–}50\%$（大约慢 $40\%$），就好像主极点更接近 $1.1\text{–}1.3\ \mathrm{MHz}$ 而不是 $1.7\ \mathrm{MHz}$。$1.7\ \mathrm{MHz}$ 的估计误差本身、较低的实际开环增益、反馈网络对次极点的额外电容负载，以及 $R_z$–$C_C$ 不完美的零极点对消（它同时产生了快速的初始跳变）都对此有所贡献。

**常见错误。** 把 $\tau$ 直接与开环时间常数 $1/(2\pi \times 1.7\ \mathrm{MHz}) \approx 94\ \mathrm{ns}$ 比较，得出波形相差 $100$ 倍的结论。负反馈使带宽乘以 $1 + \beta A_0 \approx 85\text{–}97$。

**常见错误。** 使用 $\beta = 1$ 或 $\beta = C_1/C_2 = 4$。输出经分压器 $C_2/(C_1 + C_2 + C_{in}) \approx 0.192$ 反馈；$1/\beta = 5.2$ 是噪声增益（noise gain），而信号增益为 $C_1/C_2 = 4$。

**常见错误。** 从快速的初始跳变（约 $0.3\text{–}0.4\ \mathrm{ns}$）读取 $\tau$。该跳变只完成了阶跃的前 $\sim 60\%$；建立精度由其后的慢指数尾段决定。
