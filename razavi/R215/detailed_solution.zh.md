# 详细步骤 - R215

**思路：** 共模输入只有通过某种不对称才能产生差分输出，这里的不对称是电流源 $M_5$ 与 $M_6$ 之间的阈值失配 $\Delta V$。对 $M_1$–$M_6$ 采用 $\lambda=\gamma=0$ 的饱和区平方律模型，并保留题给尾电流源输出电阻 $R_{SS}$。在该模型下，固定偏置的 $M_5$ 和 $M_6$ 不流过信号电流，因此失配是间接起作用的：它改变了它们的直流电流，从而改变了留给二极管负载 $M_3$、$M_4$ 的直流电流，使两个二极管的负载电阻不同，$1/g_{m3} \ne 1/g_{m4}$。下面依次求出这一负载失配、共模到差分的增益（计入 $R_{SS}$）、差模增益以及它们的比值。

### 第 1 步 — 标称偏置电流

把左输出端（$M_1$、$M_3$、$M_5$ 的漏极）记为 X，右输出端记为 Y，$M_1$、$M_2$ 的公共源极节点记为 P。取图 4.39(a) 所示两输出端的差分小信号电压为 $v_X-v_Y$。每个输入器件流过 $I_{D1} = I_{D2} = I_{SS}/2$，这一电流由其输出端上的电流源和二极管共同提供。图中标出每只 PMOS 电流源的标称电流为 $0.8(I_{SS}/2)$，因此每个二极管流过

$$I_0 = I_{D1} - |I_{D5,\mathrm{nom}}| = \frac{I_{SS}}{2} - 0.8\frac{I_{SS}}{2} = 0.2\frac{I_{SS}}{2}.$$

### 第 2 步 — 阈值失配对直流电流的影响

令 $\Delta V=|V_{TH5}|-|V_{TH6}|$，两管的阈值幅值相对标称值分别偏移 $+\Delta V/2$ 和 $-\Delta V/2$。令 $I_P=|I_{D5,\mathrm{nom}}|=|I_{D6,\mathrm{nom}}|$ 为每只 PMOS 电流源的标称电流幅值。PMOS 在饱和区的漏极电流幅值为 $|I_D|=\beta_p(V_{SG}-|V_{TH}|)^2/2$，其中 $\beta_p=\mu_pC_{ox}(W/L)$。固定 $V_{SG}$ 时对阈值幅值求导得到 $-g_m$。输入管保持饱和且 $\lambda=0$，在直流栅压相等时仍各流过 $I_{SS}/2$。由各输出端的电流守恒，求得电流源和二极管连接负载的电流幅值 $I_3$、$I_4$。

$$
|I_{D5}|\approx I_P-\frac{\Delta I}{2},\qquad
|I_{D6}|\approx I_P+\frac{\Delta I}{2},\qquad
\Delta I=g_{m5}\Delta V.
$$

$$
I_3\approx I_0+\frac{\Delta I}{2},\qquad I_4\approx I_0-\frac{\Delta I}{2}.
$$

一阶近似要求阈值差远小于电流源的标称过驱动电压，并且 $|\Delta I|\ll 2I_0$，使两只二极管连接负载保持导通。

### 第 3 步 — 由此产生的负载失配

平方律给出 $g_m=\sqrt{2\beta_p|I_D|}$。因此二极管连接负载的小信号电阻 $1/g_m$ 随电流幅值按 $|I_D|^{-1/2}$ 变化，展开到一阶得到

$$
\begin{aligned}
\frac{1}{g_{m3}} &\approx \frac{1}{g_{m0}}\left(1 + \frac{\Delta I}{2I_0}\right)^{-1/2} \approx \frac{1}{g_{m0}}\left(1 - \frac{\Delta I}{4I_0}\right),\\
\frac{1}{g_{m4}} &\approx \frac{1}{g_{m0}}\left(1 + \frac{\Delta I}{4I_0}\right),\\
\frac{1}{g_{m4}} - \frac{1}{g_{m3}} &\approx \frac{1}{g_{m0}}\cdot\frac{\Delta I}{2I_0}, \qquad \frac{1}{g_{m3}} + \frac{1}{g_{m4}} \approx \frac{2}{g_{m0}},
\end{aligned}
$$

其中 $g_{m0}$ 是二极管在 $I_0$ 下的标称跨导。$M_5$ 和 $M_6$（栅极接固定偏置，$\lambda = 0$）对信号而言相当于开路。

### 第 4 步 — 共模增益（从共模输入到差分输出）

对于 $v_{in1} = v_{in2} = v_{CM}$，匹配的差分对流过相等的信号电流 $i$，两者都流入 $R_{SS}$，因此 $v_P = 2iR_{SS}$，且

$$
\begin{aligned}
i &= g_{m1}(v_{CM} - v_P) = g_{m1}(v_{CM} - 2iR_{SS})\\
i &= \frac{g_{m1}v_{CM}}{1 + 2g_{m1}R_{SS}} .
\end{aligned}
$$

每个输出等于 $-i$ 乘以其负载电阻：$v_X = -i/g_{m3}$，$v_Y = -i/g_{m4}$，因此

$$A_{CM\text{-}DM} = \frac{v_X - v_Y}{v_{CM}} = -\frac{g_{m1}}{1 + 2g_{m1}R_{SS}}\left(\frac{1}{g_{m3}} - \frac{1}{g_{m4}}\right),\qquad |A_{CM\text{-}DM}| \approx \frac{g_{m1}}{1 + 2g_{m1}R_{SS}}\cdot\frac{1}{g_{m0}}\cdot\frac{|\Delta I|}{2I_0}.$$

<!-- diagram: diagram-01.cir -->

### 第 5 步 — 差模增益

令 $v_d=v_{in1}-v_{in2}$。对公共源节点列式得 $v_P/R_{SS}=-2g_{m1}v_P$，所以 $v_P=0$。这里输入管电流增量只由栅源电压决定，负载虽不匹配也不影响这一节点方程。

对于 $v_{in1} = +v_d/2$、$v_{in2} = -v_d/2$，匹配的差分对给出 $i_1 = g_{m1}v_d/2 = -i_2$，且 P 不动，因此

$$
\begin{aligned}
v_X - v_Y &= -\frac{i_1}{g_{m3}} + \frac{i_2}{g_{m4}} = -\frac{g_{m1}v_d}{2}\left(\frac{1}{g_{m3}} + \frac{1}{g_{m4}}\right),\\
|A_{DM}| &\approx \frac{g_{m1}}{g_{m0}} .
\end{aligned}
$$

### 第 6 步 — CMRR

$$
\begin{aligned}
\mathrm{CMRR} &= \left|\frac{A_{DM}}{A_{CM\text{-}DM}}\right| \approx \frac{g_{m1}/g_{m0}}{\dfrac{g_{m1}}{1 + 2g_{m1}R_{SS}}\cdot\dfrac{1}{g_{m0}}\cdot\dfrac{|\Delta I|}{2I_0}}\\
&= (1 + 2g_{m1}R_{SS})\,\frac{2I_0}{|\Delta I|} = (1 + 2g_{m1}R_{SS})\,\frac{2\,(I_{D1} - I_P)}{g_{m5}|\Delta V|}.
\end{aligned}
$$

按题给的标称电流分配 $I_P = 0.8I_{D1}$，$I_0 = 0.2I_{D1} = I_P/4$，$g_{m5} = 2I_P/|V_{GS5} - V_{TH5}|$，因此

$$\frac{2I_0}{g_{m5}|\Delta V|} = \frac{2\,I_P/4}{\left(2I_P/|V_{GS5} - V_{TH5}|\right)|\Delta V|} = \frac{|V_{GS5} - V_{TH5}|}{4\,|\Delta V|},$$

$$\mathrm{CMRR} \approx (1 + 2g_{m1}R_{SS})\,\frac{|V_{GS5} - V_{TH5}|}{4\,|\Delta V|}.$$

电流误差 $\Delta I = g_{m5}\Delta V$ 只占 $I_P$ 的一小部分，但它全部落在二极管上，而二极管只流过支路电流的 20 %，因此相对于 $I_0$ 而言它要大四倍：减小二极管负载的电流虽然提高了差模增益，但也提高了对负载失配的敏感度。

用示例参数验证。取 $|V_{GS5} - V_{TH5}| = 0.3$ V，$\Delta V = 5$ mV，$g_{m1} = 3.66$ mS，$R_{SS} = 10\ \mathrm{k}\Omega$：

$$\mathrm{CMRR} \approx (1 + 73.2)\times\frac{0.3\ \mathrm V}{4(5\ \mathrm{mV})}=1113,\qquad 20\log_{10}(1113)\approx60.9\ \mathrm{dB}.$$

**常见错误：** 以 $M_5$ 和 $M_6$“只是电流源”为由，断言 CMRR 为无穷大。它们确实不流过信号电流，但它们的直流失配改变了二极管负载的偏置，从而改变了其 $g_m$。

**常见错误：** 用 $|\Delta I|/I_P$ 表示负载电阻的相对失配。二极管连接负载的标称电流为 $I_0$，平方律展开后相对电阻失配为 $|\Delta I|/(2I_0)$。

**常见错误：** 忘记由 $g_m \propto \sqrt{I}$ 带来的因子 $1/2$，即写成 $\Delta(1/g_m)/(1/g_m) = \Delta I/I_0$，这会使 CMRR 偏小 2 倍。
