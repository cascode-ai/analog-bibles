# 详细解答 - R179

### 支路电流与器件模型

平衡时，匹配的 NMOS 差分对均分 $I_{SS}$。偏置目标是 $I_{D5}=I_{D6}=0.8(I_{SS}/2)=0.40\ \mathrm{mA}$。由节点电流定律，二极管连接的 $M_3$ 流过 $I_{D3}=I_{SS}/2-I_{D5}=0.10\ \mathrm{mA}$，$M_4$ 流过相同电流。

按常规 PMOS 偏置令各 PMOS 的源极和衬底均接 $V_{DD}$（无体效应）。由表 2.1（$\mu_p=100\ \mathrm{cm^2/(V\cdot s)}$、$t_{ox}=9\ \mathrm{nm}$），得 $C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$，从而 $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$，$\beta_p=\mu_p C_{ox}(W/L)=(38.4\ \mu\mathrm{A/V^2})(100)=3.84\ \mathrm{mA/V^2}$。PMOS 的电压和电流取正值，先采用忽略沟道长度调制的饱和区平方律：

$$
I_D=\tfrac12\beta_p V_{ov}^2,\qquad
V_{ov}=V_{SG}-|V_{TH}|,\qquad V_{SD}\ge V_{ov}>0.
$$

### 栅极偏置与饱和区验证

由电流关系反求过驱动电压，再换算成栅极对地电压：

$$
\begin{aligned}
V_{ov5}&=\sqrt{\frac{2I_{D5}}{\beta_p}}
=\sqrt{\frac{2(0.40\ \mathrm{mA})}{3.84\ \mathrm{mA/V^2}}}=0.456\ \mathrm{V},\\
V_{SG5}&=|V_{TH}|+V_{ov5}=1.256\ \mathrm{V},\\
V_b&=V_{DD}-V_{SG5}\approx 1.744\ \mathrm{V}.
\end{aligned}
$$

$M_5$ 的漏极同接 $M_3$ 的栅极和漏极。因此 $V_{SD5}=V_{SG3}=|V_{TH}|+\sqrt{2I_{D3}/\beta_p}\approx 1.028\ \mathrm{V}$，大于 $V_{ov5}=0.456\ \mathrm{V}$。右支路同样满足饱和条件。

### 按表 2.1 计入沟道长度调制的修正

按表 2.1 给出的 $\lambda_p=0.2\ \mathrm{V^{-1}}$ 计入沟道长度调制，并将上一步的漏源电压作为初值，则电流模型为 $I_{D5}=\tfrac12\beta_p V_{ov5}^2(1+\lambda_p V_{SD5})$，可得

$$
V_{ov5}\approx\sqrt{\frac{2(0.40\ \mathrm{mA})}{(3.84\ \mathrm{mA/V^2})[1+(0.2\ \mathrm{V^{-1}})(1.028\ \mathrm{V})]}}
=0.416\ \mathrm{V},\qquad V_b\approx 1.78\ \mathrm{V}.
$$

若对 $M_3$ 与 $M_5$ 同时以 $\lambda_p=0.2\ \mathrm{V^{-1}}$ 联立自洽求解，得 $V_{SD5}=1.008\ \mathrm{V}$、$V_{ov5}=0.416\ \mathrm{V}$、$V_b=1.784\ \mathrm{V}$，保留两位小数仍为 $1.78\ \mathrm{V}$。给定过驱动电压时，调制因子会增加电流，因此达到目标电流所需的过驱动电压减小，栅极偏置升高。
