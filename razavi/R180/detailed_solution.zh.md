# 详细解答 - R180

### 电流分配与负载电压

以 $X$、$Y$ 表示左右输出，$P$ 表示 NMOS 共源节点。这里的摆幅以任一二极管连接负载刚截止为边界。按常规 CMOS 衬底连接（NMOS 衬底接地、PMOS 衬底接 $V_{DD}$）与直流摆幅常规手算近似（$\lambda=0$）求解。由表 2.1（$t_{ox}=9\times 10^{-9}\ \mathrm{m}$，$\varepsilon_{ox}=3.9\varepsilon_0\approx 3.45\times 10^{-11}\ \mathrm{F/m}$，$U_{On}=350\ \mathrm{cm^2/V/s}$，$U_{Op}=100\ \mathrm{cm^2/V/s}$）得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$、$\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$。令 $\beta_{n,p}=\mu_{n,p}C_{ox}(W/L)$，结合 $W/L=50/0.5=100$ 得 $\beta_n=13.4\ \mathrm{mA/V^2}$，$\beta_p=3.84\ \mathrm{mA/V^2}$。

PMOS 电流源处于饱和区时，各提供 $I_{D5}=I_{D6}=0.8(I_{SS}/2)=0.40\ \mathrm{mA}$。若尾源提供 $I_{SS}$，可将输入管电流写为 $I_{D1,2}=I_{SS}/2\pm\Delta$，其中 $\Delta$ 是从右支路转向左支路的电流。由节点电流定律得

$$
I_{D3}=I_{SS}/2-I_{D5}+\Delta=0.10\ \mathrm{mA}+\Delta,\qquad
I_{D4}=I_{SS}/2-I_{D6}-\Delta=0.10\ \mathrm{mA}-\Delta.
$$

二极管连接的 PMOS 导通时满足 $I_D=\tfrac12\beta_p(V_{DD}-V_{\mathrm{node}}-|V_{THP}|)^2$，且输出节点电压 $V_{\mathrm{node}}<V_{DD}-|V_{THP}|$。反求两侧输出得

$$
V_X=V_{DD}-|V_{THP}|-\sqrt{\frac{2 I_{D3}}{\beta_p}},\qquad
V_Y=V_{DD}-|V_{THP}|-\sqrt{\frac{2 I_{D4}}{\beta_p}}.
$$

平衡时，每只二极管流过 $0.10\ \mathrm{mA}$，可得 $V_X=V_Y\approx 1.972\ \mathrm{V}$。随着 $\Delta$ 增大，$V_X$ 下降，$V_Y$ 上升。在该工作分支的端点 $\Delta=0.10\ \mathrm{mA}$，输出差值最负，此时 $I_{D3}=0.20\ \mathrm{mA}$，$I_{D4}=0$：

$$
V_Y=V_{DD}-|V_{THP}|=2.200\ \mathrm{V},\qquad
V_X=V_Y-\sqrt{\frac{2(0.20\ \mathrm{mA})}{3.84\ \mathrm{mA/V^2}}}=1.877\ \mathrm{V}.
$$

交换两支路后，差值反号。因此差分峰值幅度为 $0.323\ \mathrm{V}$，峰峰值约为 $0.645\ \mathrm{V}$。若在直流二极管/电流源方程中计入表 2.1 的沟道长度调制（$\lambda_p=0.2\ \mathrm{V^{-1}}$），平衡输出略升至约 $1.99\ \mathrm{V}$，截止端点 $V_X$ 升至约 $1.90$–$1.91\ \mathrm{V}$，对应差分峰峰值约为 $0.585$–$0.596\ \mathrm{V}$。

### 验证摆幅端点的工作区

取平衡时的最低输入共模偏置，并在改变电流分配时保持该偏置不变。任一 NMOS 的体效应阈值为

$$
V_{THN}(V_P)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right).
$$

在饱和区，输入栅极电压满足 $V_{in,i}=V_P+V_{THN}(V_P)+\sqrt{2I_{Di}/\beta_n}$，其中 $i=1,2$。平衡时允许的最低 $V_P$ 为 $0.400\ \mathrm{V}$，得 $V_{THN}=0.786\ \mathrm{V}$，于是

$$
V_{in,CM}=V_P+V_{THN}(V_P)+\sqrt{\frac{2(I_{SS}/2)}{\beta_n}}
\approx 0.400\ \mathrm{V}+0.786\ \mathrm{V}+0.273\ \mathrm{V}=1.459\ \mathrm{V}.
$$

在端点，取 $I_{D1}=0.60\ \mathrm{mA}$、$I_{D2}=0.40\ \mathrm{mA}$，将两个栅极电压方程取平均：

$$
V_{in,CM}=V_P+V_{THN}(V_P)+
\frac{\sqrt{2I_{D1}/\beta_n}+\sqrt{2I_{D2}/\beta_n}}{2}.
$$

末项约为 $0.272\ \mathrm{V}$。代入未舍入的平衡偏置，解得 $V_P\approx 0.4012\ \mathrm{V}$。随着 $|\Delta|$ 增大，两管过驱动的平均值减小，故单调函数 $V_P+V_{THN}(V_P)$ 增大。整个摆幅内尾源余度均达到 $0.4\ \mathrm{V}$。NMOS 的饱和条件在此端点最严格，即 $V_{\mathrm{node}}\ge V_P+\sqrt{2I_{D1}/\beta_n}\approx 0.7004\ \mathrm{V}$，较低的输出 $1.877\ \mathrm{V}$ 也满足。

PMOS 电流源要求 $V_{DD}-V_{\mathrm{node}}\ge\sqrt{2I_{D5}/\beta_p}\approx 0.456\ \mathrm{V}$，即输出上限为 $2.544\ \mathrm{V}$。所算工作分支的两端输出都不超过 $2.200\ \mathrm{V}$。

### 二极管截止后

恰在 $I_{D2}=0.40\ \mathrm{mA}$ 时，理想模型允许 $V_Y$ 位于二极管截止电压与 $M_6$ 饱和边界之间。这一区间内两股电流保持相等。当 $I_{D2}$ 低于 $0.40\ \mathrm{mA}$，$M_6$ 必须进入线性区才可提供较小的电流。工作分支的改变使理想传输曲线出现跳变。本题给出的摆幅取在两只二极管负载导通的分支上，直到其两个极限端点。
