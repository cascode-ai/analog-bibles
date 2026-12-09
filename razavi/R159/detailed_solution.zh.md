# 详细解答 - R159

### 1. 求每个器件的电流和过驱动电压

平衡时 $V_{in1}=V_{in2}$。两个匹配的 NMOS 共用源极且阈值相同，因此过驱动电压 $V_{ov}=V_{GS}-V_{TH}$ 相等。由于题目未给出漏极电压 $V_{DS}$ 和负载电阻 $R_D$，假设漏极电压裕量足以满足 $V_{DS}\ge V_{ov}$，并按第 4.2.2 节采用理想尾电流源 $I_{SS}$ 与 $\lambda=0$ 的饱和区平方律模型（忽略表 2.1 中的 $\lambda = 0.1\ \mathrm{V^{-1}}$）。在 $\lambda=0$ 下，过驱动电压相同的两管电流也相同，所以

$$
I_{D1}+I_{D2}=I_{SS},\qquad I_{D1}=I_{D2}=I_{SS}/2.
$$

单管电流为 $I_D=\beta V_{ov}^2/2$，其中 $\beta=\mu_nC_{ox}(W/L)$。令其等于 $I_{SS}/2$，并对导通的 NMOS 取正根，得到

$$
V_{ov}=\sqrt{\frac{I_{SS}}{\beta}}.
$$

### 2. 计算并比较两种尺寸

由表 2.1 得 $\mu_n = \mathrm{UO} = 350\ \mathrm{cm^2/(V\cdot s)}$，$t_{ox} = \mathrm{TOX} = 9\ \mathrm{nm}$，因此

$$C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9 \times 8.854\times 10^{-12}\ \mathrm{F/m}}{9\times 10^{-9}\ \mathrm{m}} \approx 3.84\ \mathrm{fF/\mu m^2}, \qquad \mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}.$$

当 $W/L=25/0.5=50$ 时，器件系数和过驱动电压为

$$
\begin{aligned}
\beta &=(134\ \mu\mathrm{A/V^2})(50)=6.7\ \mathrm{mA/V^2},\\
V_{ov}&=\sqrt{\frac{1\ \mathrm{mA}}{6.7\ \mathrm{mA/V^2}}}
       \approx 0.386\ \mathrm V.
\end{aligned}
$$

当 $W/L=50/0.5=100$ 时，$\beta$ 加倍至 $13.4\ \mathrm{mA/V^2}$。代入同一公式得 $V_{ov}=\sqrt{1\ \mathrm{mA}/(13.4\ \mathrm{mA/V^2})}\approx 0.273\ \mathrm V$。

两种差分对中的每个器件均承载 $0.5\ \mathrm{mA}$。电流固定时，$W/L$ 减半会使所需的 $V_{ov}^2$ 加倍，因此 $25/0.5$ 的单管过驱动电压是 $50/0.5$ 的 $\sqrt2$ 倍。
