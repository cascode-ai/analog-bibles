# 详细步骤 - R155

**思路：** 平衡时，两只匹配器件均分尾电流。再用饱和区平方律求过驱动电压。

### 第 1 步 — 每个器件中的电流

平衡时（$V_{in1} = V_{in2}$），两只匹配器件的 $V_{GS}$ 和 $V_{TH}$ 分别相同。由于题目未指定漏极电压 $V_{DS}$ 或负载电阻 $R_D$，无法代入沟道长度调制因子 $(1+\lambda V_{DS})$；按第 4.2.2 节，采用理想尾电流源 $I_{SS}$ 与 $\lambda=0$ 的饱和区平方律模型（忽略表 2.1 中的 $\lambda = 0.1\ \mathrm{V^{-1}}$）。在饱和区且 $\lambda=0$ 时，只要漏极电压裕量足以使每只器件满足 $V_{DS}\ge V_{ov}$，即使漏极电压不同，两支电流也相等。在公共源极节点应用 KCL 得 $I_{D1}+I_{D2}=I_{SS}$，所以

$$I_{D1} = I_{D2} = \frac{I_{SS}}{2} = \frac{1\ \mathrm{mA}}{2} = 0.5\ \mathrm{mA}.$$

### 第 2 步 — 求解过驱动电压

令 $V_{ov}=V_{GS}-V_{TH}$。由表 2.1 得 $\mu_n = \mathrm{UO} = 350\ \mathrm{cm^2/(V\cdot s)}$，$t_{ox} = \mathrm{TOX} = 9\ \mathrm{nm}$，因此

$$C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9 \times 8.854\times 10^{-12}\ \mathrm{F/m}}{9\times 10^{-9}\ \mathrm{m}} \approx 3.84\ \mathrm{fF/\mu m^2}, \qquad \mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}.$$

从而

$$\beta = \mu_nC_{ox}\frac{W}{L} = \left(134\ \mu\mathrm{A/V^2}\right)\left(\frac{50}{0.5}\right) = (134\ \mu\mathrm{A/V^2})(100) = 13.4\ \mathrm{mA/V^2},$$

应用饱和区平方律 $I_D=\frac12\beta V_{ov}^2$，令 $I_D=I_{SS}/2$，得

$$
\begin{aligned}
\frac{I_{SS}}{2} &= \frac12\,\beta\,V_{ov}^2\\
V_{ov} &= \sqrt{\frac{I_{SS}}{\beta}} .
\end{aligned}
$$

两个 $\tfrac12$ 因子相互抵消。数值计算：

$$
\begin{aligned}
V_{ov} &= \sqrt{\frac{1\ \mathrm{mA}}{13.4\ \mathrm{mA/V^2}}}\\
&= \sqrt{0.07463\ \mathrm{V^2}}\\
&= 0.273\ \mathrm{V}.
\end{aligned}
$$

### 结果

$$V_{GS} - V_{TH} = \sqrt{\frac{I_{SS}}{\mu_nC_{ox}(W/L)}} = \sqrt{\frac{1\ \mathrm{mA}}{(134\ \mu\mathrm{A/V^2})(100)}} \approx 0.273\ \mathrm{V},$$

每个晶体管流过 $I_{SS}/2 = 0.5$ mA。

**常见错误：** 让每个器件都流过全部尾电流：$\sqrt{2(1\ \mathrm{mA})/(13.4\ \mathrm{mA/V^2})} = 0.386$ V。这是单个器件流过全部 $I_{SS}$ 时的过驱动电压，只有在差分对完全导向一边时才会出现。

**常见错误：** 漏掉平方律中的因子 $\tfrac12$，即写成 $I_D = \beta V_{ov}^2$。取 $I_D = 0.5$ mA 时，得到 $\sqrt{0.5\ \mathrm{mA}/13.4\ \mathrm{mA/V^2}} = 0.193$ V，小了 $\sqrt{2}$ 倍。
