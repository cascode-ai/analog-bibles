# 详细步骤 - R156

**思路：** 利用公共源极电压和平方律求电流差。尾电流固定，给出了电流之和，由此求得各支电流。

### 第 1 步 — 差分对的三个方程

先假设两只器件均导通且工作在饱和区，各自满足 $V_{DS}\ge V_{GS}-V_{TH}$。由于题目未给出漏极电压 $V_{DS}$ 和负载电阻 $R_D$，假设漏极电压裕量充足，并按第 4.2.2 节采用理想尾电流源 $I_{SS}$ 与 $\lambda=0$ 的饱和区平方律模型（忽略表 2.1 中的 $\lambda = 0.1\ \mathrm{V^{-1}}$）。令 $\beta=\mu_nC_{ox}(W/L)$。由 KCL、公共源极电压和 $\lambda=0$ 时的饱和区平方律得

$$I_{D1} + I_{D2} = I_{SS}, \qquad \Delta V_{in} \equiv V_{in1} - V_{in2} = V_{GS1} - V_{GS2}, \qquad V_{GS} = V_{TH} + \sqrt{\frac{2I_D}{\beta}} .$$

两只匹配器件共用源极节点，阈值电压相同，两项相消后得到

$$\Delta V_{in} = \sqrt{\frac{2I_{D1}}{\beta}} - \sqrt{\frac{2I_{D2}}{\beta}} .$$

### 第 2 步 — 推导 $I_{D1} - I_{D2}$

两边平方，并利用 $I_{D1} + I_{D2} = I_{SS}$：

$$\Delta V_{in}^2 = \frac{2}{\beta}\left(I_{D1} + I_{D2} - 2\sqrt{I_{D1}I_{D2}}\right) = \frac{2}{\beta}\left(I_{SS} - 2\sqrt{I_{D1}I_{D2}}\right).$$

再次平方前，先移项得到 $2\sqrt{I_{D1}I_{D2}}=I_{SS}-\frac{\beta}{2}\Delta V_{in}^2$。该式非负，要求 $|\Delta V_{in}|\le\sqrt{2I_{SS}/\beta}$。等号对应一支电流刚好为零，尾电流开始完全转向另一支。再次平方得到

$$4I_{D1}I_{D2} = \left(I_{SS} - \frac{\beta}{2}\Delta V_{in}^2\right)^2 .$$

利用 $(I_{D1} - I_{D2})^2 = (I_{D1} + I_{D2})^2 - 4I_{D1}I_{D2}$：

$$
\begin{aligned}
(I_{D1} - I_{D2})^2 &= I_{SS}^2 - \left(I_{SS} - \frac{\beta}{2}\Delta V_{in}^2\right)^2\\
&= I_{SS}^2 - I_{SS}^2 + \beta I_{SS}\Delta V_{in}^2 - \frac{\beta^2}{4}\Delta V_{in}^4\\
&= \frac{\beta^2}{4}\Delta V_{in}^2\left(\frac{4I_{SS}}{\beta} - \Delta V_{in}^2\right).
\end{aligned}
$$

开平方并取与 $\Delta V_{in}$ 相同的符号（栅极电压较高的一边电流较大）：

$$I_{D1} - I_{D2} = \frac12\,\beta\,\Delta V_{in}\sqrt{\frac{4I_{SS}}{\beta} - \Delta V_{in}^2}.$$

在平方律模型中，输入超过这一阈值时，栅极电压较高的器件承载全部 $I_{SS}$。

### 第 3 步 — 数值

由表 2.1 得 $\mu_n = \mathrm{UO} = 350\ \mathrm{cm^2/(V\cdot s)}$，$t_{ox} = \mathrm{TOX} = 9\ \mathrm{nm}$，因此

$$C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9 \times 8.854\times 10^{-12}\ \mathrm{F/m}}{9\times 10^{-9}\ \mathrm{m}} \approx 3.84\ \mathrm{fF/\mu m^2}, \qquad \mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}.$$

$$\beta = \mu_nC_{ox}\frac{W}{L} = (134\ \mu\mathrm{A/V^2})(100) = 13.4\ \mathrm{mA/V^2}.$$

适用性：$\sqrt{2I_{SS}/\beta} = \sqrt{2(1\ \mathrm{mA})/(13.4\ \mathrm{mA/V^2})} = 0.386$ V $\gg$ 50 mV，因此两个器件都导通。于是

$$
\begin{aligned}
\frac{4I_{SS}}{\beta} &= \frac{4(1\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}} = 0.2985\ \mathrm{V^2},\\
\Delta V_{in}^2 &= (0.05\ \mathrm{V})^2 = 0.0025\ \mathrm{V^2},\\
\sqrt{0.2985 - 0.0025}\ \mathrm{V} &= \sqrt{0.2960}\ \mathrm{V} = 0.5441\ \mathrm{V},\\
\frac12\beta\,\Delta V_{in} &= \frac12(13.4\ \mathrm{mA/V^2})(0.05\ \mathrm{V}) = 0.335\ \mathrm{mA/V},\\
I_{D1} - I_{D2} &= (0.335\ \mathrm{mA/V})(0.5441\ \mathrm{V}) = 0.1823\ \mathrm{mA}.
\end{aligned}
$$

### 第 4 步 — 各自的电流

由 $I_{D1} + I_{D2} = 1$ mA：

$$
\begin{aligned}
I_{D1} &= \frac{I_{SS} + (I_{D1} - I_{D2})}{2} = \frac{1 + 0.1823}{2}\ \mathrm{mA} = 0.591\ \mathrm{mA},\\
I_{D2} &= \frac{I_{SS} - (I_{D1} - I_{D2})}{2} = \frac{1 - 0.1823}{2}\ \mathrm{mA} = 0.409\ \mathrm{mA}.
\end{aligned}
$$

由两支电流可得下列过驱动电压。再用两者之差核对输入。

$$
\begin{aligned}
\sqrt{2I_{D1}/\beta} &= \sqrt{2(0.5911)/13.4}\ \mathrm{V} = 0.2970\ \mathrm{V},\\
\sqrt{2I_{D2}/\beta} &= \sqrt{2(0.4089)/13.4}\ \mathrm{V} = 0.2470\ \mathrm{V},
\end{aligned}
$$

两者之差 $V_{GS1} - V_{GS2} = 0.0500$ V，正好还原 50 mV 的输入。

### 第 5 步 — 与小信号估计的比较

取 $G_m = \sqrt{\beta I_{SS}} = \sqrt{(13.4\ \mathrm{mA/V^2})(1\ \mathrm{mA})} = 3.66$ mS，线性估计为

$$I_{D1} - I_{D2} \approx G_m\Delta V_{in} = (3.66\ \mathrm{mS})(50\ \mathrm{mV}) = 0.183\ \mathrm{mA},$$

线性估计比精确值 0.1823 mA 约高 0.4%。50 mV 的输入远小于完全转向阈值 386 mV。

### 结果

$$I_{D1} \approx 0.591\ \mathrm{mA}, \qquad I_{D2} \approx 0.409\ \mathrm{mA}\qquad (I_{D1} - I_{D2} \approx 0.182\ \mathrm{mA}),$$

由 $I_{D1} - I_{D2} = \tfrac12\beta\Delta V_{in}\sqrt{4I_{SS}/\beta - \Delta V_{in}^2}$（$\beta = 13.4\ \mathrm{mA/V^2}$）得到。栅极电压较高的一边（$M_1$）电流较大。

**常见错误：** 以为 50 mV 就能使差分对“翻转”，把全部 1 mA 送入 $M_1$。完全导向需要 $|\Delta V_{in}| \ge \sqrt{2I_{SS}/\beta} = 0.386$ V；在 50 mV 时，电流的不平衡只有 $I_{SS}$ 的约 18%。

**常见错误：** 使用错误的关系式，如 $\Delta I = \beta\Delta V_{in}^2$（得到 0.034 mA），或者忘记两个电流之和仍须等于 $I_{SS} = 1$ mA。
