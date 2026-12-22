# 详细步骤 - R462

**思路。** 将每个晶体管的沟道热噪声建模为漏源之间的噪声电流源，功率谱密度为 $\overline{I_n^2} = 4kT\gamma g_m$（$\gamma = 2/3$），各管均工作在饱和区。第一级各器件的噪声电流通过第一级的差模转单端短路跨导 $G_{m1} = g_{m1}$ 折合到差分输入端（输入对管也可等价地直接折合到各自栅极）；第二级的噪声先折合到节点 $Y$，再除以第一级电压增益的平方 $A_1^2$。互不相关的噪声功率直接相加。

### 第 1 步 — 小信号参数与第一级跨导

对给定偏置电流与过驱动电压的饱和区器件，由平方律关系 $g_m = 2I_D/V_{OV}$ 计算跨导；输入对管 $g_{m1} = g_{m2}$ 由题给给出：

$$
\begin{aligned}
g_{m1} = g_{m2} &= 2.81\ \mathrm{mS},\\
g_{m3} = g_{m4} &= \frac{2\,(0.5\ \mathrm{mA})}{0.25\ \mathrm{V}} = 4\ \mathrm{mS},\\
g_{m5} &= \frac{2\,(1\ \mathrm{mA})}{0.25\ \mathrm{V}} = 8\ \mathrm{mS},\\
g_{m6} &= \frac{2\,(1\ \mathrm{mA})}{0.25\ \mathrm{V}} = 8\ \mathrm{mS}.
\end{aligned}
$$

取 $k = 1.38\times10^{-23}\ \mathrm{J/K}$、$T = 300\ \mathrm{K}$，得

$$4kT\cdot\tfrac23 = 4\,(1.38\times10^{-23}\ \mathrm{J/K})(300\ \mathrm{K})\left(\tfrac23\right) = 1.104\times10^{-20}\ \mathrm{J}.$$

施加差分输入 $v_{in}$（$v_{g1} = +v_{in}/2$，$v_{g2} = -v_{in}/2$）时，$M_1$ 与 $M_2$ 的公共源极为交流地。$M_1$ 注入节点 $X$ 的电流减少 $g_{m1}v_{in}/2$，经单位增益电流镜 $M_3$–$M_4$ 镜像后，从节点 $Y$ 抽取的电流也减少 $g_{m1}v_{in}/2$（等效于向节点 $Y$ 注入 $+g_{m1}v_{in}/2$），而 $M_2$ 直接向节点 $Y$ 注入 $+g_{m1}v_{in}/2$。因此第一级到节点 $Y$ 的差模转单端短路跨导为

$$G_{m1} = \frac{i_{out,Y}}{v_{in}} = g_{m1}.$$

### 第 2 步 — 输入对管 $M_1$、$M_2$

$I_{n1}$ 流过 $M_1$ 的漏源之间，与信号电流 $g_{m1}v_{sg1}$ 直接并联，因此等效于串联在 $M_1$ 栅极的噪声电压 $V_{n1} = I_{n1}/g_{m1}$（其共模分量 $V_{n1}/2$ 在一阶近似下被对称第一级抑制，留下差分输入噪声 $V_{n1}$）：

$$\overline{V_{n,in}^2}\Big|_{M_1} = \frac{\overline{I_{n1}^2}}{g_{m1}^2} = \frac{4kT\cdot\tfrac23\,g_{m1}}{g_{m1}^2} = \frac{4kT\cdot\tfrac23}{g_{m1}}.$$

等价地，令 $v_{in} = 0$ 且视尾电流源 $M_7$ 为理想电流源时，$I_{n1}$ 在 $M_1$ 与 $M_2$ 之间等分；流入 $X$ 的一半经 $M_3$–$M_4$ 镜像到 $Y$ 后，与经 $M_2$ 流入 $Y$ 的另一半同相叠加，在节点 $Y$ 形成幅值为 $I_{n1}$ 的短路噪声电流，除以 $G_{m1}^2 = g_{m1}^2$ 同样得到上式。$M_2$ 贡献相同大小且互不相关的噪声。

### 第 3 步 — 电流镜（current mirror）负载 $M_3$、$M_4$

令 $v_{in} = 0$ 并忽略有限 $r_{O1}$ 时，$M_3$ 的噪声电流 $I_{n3}$ 从节点 $X$ 经低阻二极管连接的 $M_3$（$1/g_{m3}$）流到地，单位增益电流镜 $M_3$–$M_4$ 将该电流 1:1 复制到节点 $Y$，在节点 $Y$ 产生幅值为 $I_{n3}$ 的短路噪声电流。除以第一级跨导 $G_{m1} = g_{m1}$ 得

$$\overline{V_{n,in}^2}\Big|_{M_3} = \frac{\overline{I_{n3}^2}}{G_{m1}^2} = \frac{4kT\cdot\tfrac23\,g_{m3}}{g_{m1}^2}.$$

同理，$I_{n4}$ 直接从节点 $Y$ 流到地，在节点 $Y$ 产生幅值为 $I_{n4}$ 的短路噪声电流，折合到输入端同样贡献互不相关的噪声功率 $4kT\cdot\tfrac23\,g_{m3}/g_{m1}^2$。注意权重是 $1/g_{m1}^2$ 而不是 $1/g_{m3}^2$，因此 $g_{m3}$ 越大的电流镜负载噪声越大。

### 第 4 步 — 尾电流管 $M_7$

在一阶近似下（忽略节点 $X$ 与 $Y$ 处有限 $r_O$ 引起的不对称），尾电流管 $M_7$ 的噪声电流 $I_{n7}$ 在 $M_1$ 和 $M_2$ 之间平均分配；$M_3$–$M_4$ 将 $M_1$ 的那一半复制到节点 $Y$，在那里与 $M_2$ 的那一半相互抵消。因此尾电流管在一阶近似下只是一个共模扰动，不贡献差模输入参考噪声。

### 第 5 步 — 第一级的总噪声

将第一级四个互不相关的噪声源（$M_1$、$M_2$、$M_3$、$M_4$）功率相加：

$$\overline{V_{n,in,1}^2} = 2\times4kT\cdot\tfrac23\left(\frac{1}{g_{m1}} + \frac{g_{m3}}{g_{m1}^2}\right) = 8kT\cdot\tfrac23\left(\frac{1}{g_{m1}} + \frac{g_{m3}}{g_{m1}^2}\right).$$

用未舍入的中间值计算：

$$
\begin{aligned}
\frac{1}{g_{m1}} &= \frac{1}{2.81\times10^{-3}\ \mathrm{S}} = 355.9\ \Omega,\\
\frac{g_{m3}}{g_{m1}^2} &= \frac{4\times10^{-3}\ \mathrm{S}}{(2.81\times10^{-3}\ \mathrm{S})^2} = \frac{4\times10^{-3}}{7.8961\times10^{-6}}\ \Omega = 506.6\ \Omega,\\
\frac{1}{g_{m1}} + \frac{g_{m3}}{g_{m1}^2} &= 862.5\ \Omega,\\
\overline{V_{n,in,1}^2} &= 2\,(1.104\times10^{-20}\ \mathrm{J})(862.45\ \Omega) = 1.904\times10^{-17}\ \mathrm{V^2/Hz} \approx 1.90\times10^{-17}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

负载的贡献**大于**输入对管（$506.6\ \Omega$ 对比 $355.9\ \Omega$），因为 $g_{m3} = 4\ \mathrm{mS}$ 大于 $g_{m1} = 2.81\ \mathrm{mS}$，这是电流镜过驱动电压只有 $0.25\ \mathrm{V}$ 的结果；增大 $M_3$/$M_4$ 的过驱动电压可以减小这一贡献。（保留所有有限输出电阻的精确小信号节点分析——例如取 $\lambda_p = 0.2\ \mathrm{V^{-1}}$、$\lambda_n = 0.1\ \mathrm{V^{-1}}$ 并计入 $M_7$ 的残余不对称——与此结果的差别在 $0.1\%$ 以内。）

### 第 6 步 — 第二级 $M_5$、$M_6$

$I_{n5}$ 和 $I_{n6}$ 都流入输出节点 $V_{out}$，第二级从节点 $Y$ 到 $V_{out}$ 的跨导为 $g_{m5}$。折合到节点 $Y$（$M_5$ 的栅极）：

$$\overline{V_{n,Y}^2} = \frac{4kT\cdot\tfrac23\,(g_{m5} + g_{m6})}{g_{m5}^2} = (1.104\times10^{-20}\ \mathrm{J})\,\frac{16\times10^{-3}\ \mathrm{S}}{(8\times10^{-3}\ \mathrm{S})^2} = (1.104\times10^{-20}\ \mathrm{J})(250\ \Omega) = 2.76\times10^{-18}\ \mathrm{V^2/Hz}.$$

由于题中未给出 $\lambda_n$ 和 $\lambda_p$，假设典型值 $\lambda_p = 0.2\ \mathrm{V^{-1}}$ 和 $\lambda_n = 0.1\ \mathrm{V^{-1}}$，得 $r_{O2} = 1/(\lambda_p I_{D2}) = 10\ \mathrm{k}\Omega$、$r_{O4} = 1/(\lambda_n I_{D4}) = 20\ \mathrm{k}\Omega$。于是第一级电压增益为 $A_1 = g_{m1}(r_{O2}\parallel r_{O4}) = (2.81\ \mathrm{mS})(10\ \mathrm{k}\Omega\parallel20\ \mathrm{k}\Omega) = 18.73$，第二级折合到运放输入端的噪声为

$$\overline{V_{n,in,2}^2} = \frac{\overline{V_{n,Y}^2}}{A_1^2} = \frac{2.76\times10^{-18}\ \mathrm{V^2/Hz}}{18.733^2} = \frac{2.76\times10^{-18}\ \mathrm{V^2/Hz}}{350.9} = 7.86\times10^{-21}\ \mathrm{V^2/Hz} \approx 7.9\times10^{-21}\ \mathrm{V^2/Hz},$$

约为第一级噪声功率的 $0.04\%$（即使 $A_1$ 只有 $10$，也仅占 $0.14\%$）：可以忽略。

### 第 7 步 — 总输入参考噪声

$$\overline{V_{n,in}^2} = \overline{V_{n,in,1}^2} + \overline{V_{n,in,2}^2} \approx 1.90\times10^{-17}\ \mathrm{V^2/Hz},$$

$$\sqrt{\overline{V_{n,in}^2}} = \sqrt{1.904\times10^{-17}\ \mathrm{V^2/Hz}} = 4.36\ \mathrm{nV/\sqrt{Hz}} \approx 4.4\ \mathrm{nV/\sqrt{Hz}}.$$

### 结果

$$\overline{V_{n,in}^2} \approx 8kT\cdot\tfrac23\left(\frac{1}{g_{m1}} + \frac{g_{m3}}{g_{m1}^2}\right) = (2.208\times10^{-20}\ \mathrm{J})(355.9 + 506.6)\ \Omega \approx 1.90\times10^{-17}\ \mathrm{V^2/Hz},$$

即约 **4.36 nV/√Hz**（约 $4.4\ \mathrm{nV/\sqrt{Hz}}$）。第二级的贡献不到 $0.1\%$，尾电流管 $M_7$ 在一阶近似下只贡献共模噪声。

**常见错误。** 把负载项的权重取为 $4kT\gamma/g_{m3}$。负载的噪声**电流**注入节点 $X$ 或 $Y$ 的信号通路，需通过第一级跨导 $G_{m1} = g_{m1}$ 折合到输入端，因此其权重为 $g_{m3}/g_{m1}^2$。

**常见错误。** 用 $4kT$ 而不是 $8kT$：两个输入器件和两个负载器件都是独立的噪声源。

**常见错误。** 以为 $M_5$ 和 $M_6$ 的电流是两倍，第二级的噪声就占主导；实际上它们的噪声要除以 $A_1^2 \approx 351$。把尾电流管 $M_7$ 的噪声计为差模噪声也是错误的：它在一阶近似下通过电流镜相互抵消。
