# 详细步骤 - A037

如图 P2.4-7 的等效电路与器件剖面图所示，在 p 型衬底 CMOS 工艺中置于隔离 n 阱内的扩散电阻由 $\mathrm{p}^+$ 扩散条构成（对应 $R_1$），而 n 阱左右两端的 $\mathrm{n}^+$ 阱接触通过 Metal 1 分别与 $\mathrm{p}^+$ 扩散条的两端（$v_{in}$ 和 $v_{out}$）直接短接，从而使 n 阱体电阻 $R_{\text{n-well}}$ 与 $R_1$ 并联。对比 n 阱接固定 $5\ \mathrm{V}$ 电源与按图 P2.4-7 连接时扩散电阻结偏压的变化即可判断其影响。

### 第 1 步 — n 阱接固定 $5\ \mathrm{V}$ 时电压系数的来源

$\mathrm{p}^+$ 扩散电阻依靠其未被耗尽的垂向截面导电。它与周围 n 阱形成的 pn 结耗尽层宽度按 $\sqrt{\phi_0 + V_R}$ 变化（$\phi_0$ 为内建电势，$V_R$ 为局部反向偏压）：$V_R$ 越大，耗尽层向导电区扩展越宽，剩余有效导电厚度越薄，电阻越大。

当 n 阱接固定 $5\ \mathrm{V}$ 电源时，由于标称阻值 $R_{1,\text{nom}} = R_2 = 10\ \mathrm{k\Omega}$，分压输出约为 $v_{out} \approx v_{in}\,R_2/(R_{1,\text{nom}} + R_2) = v_{in}/2 = 1.25\ \mathrm{V}$。电阻位置 $x$ 处的局部反向偏压为

$$
V_R(x) = 5\ \mathrm{V} - v_{p^+}(x),
$$

其中 $v_{p^+}(x)$ 从 $v_{in} = 2.5\ \mathrm{V}$ 降至 $v_{out} \approx 1.25\ \mathrm{V}$，从而沿 $R_1$ 的反偏电压约为 $V_R(x) \approx 2.5\text{–}3.75\ \mathrm{V}$。由于 $V_R(x)$ 随 $v_{in}$ 和 $v_{out}$ 变化，耗尽层宽度进而 $R_1$ 的阻值都会跟随信号端电压波动，这正是扩散电阻呈现电压系数（$K_1 = 200\ \mathrm{ppm/V}$）的物理根源。

### 第 2 步 — 图 P2.4-7 自举连接的作用

在图 P2.4-7 中，Metal 1 将左侧 $\mathrm{n}^+$ 阱接触短接至 $\mathrm{p}^+$ 条左端（$v_{in}$），将右侧 $\mathrm{n}^+$ 阱接触短接至 $\mathrm{p}^+$ 条右端（$v_{out}$）。由于 $\mathrm{p}^+$ 扩散条和下方的 n 阱都是连接在相同两端电位之间的均匀电阻条，二者电势沿电阻长度 $L$ 按相同的线性规律下降：

$$
v_{\text{well}}(x) \approx v_{p^+}(x) = v_{in} - \frac{x}{L}(v_{in} - v_{out})
\quad\Longrightarrow\quad
V_R(x) = v_{\text{well}}(x) - v_{p^+}(x) \approx 0\ \mathrm{V},
$$

沿整个电阻处处成立，且与 $v_{in}$、$v_{out}$ 的信号大小无关。由于 n 阱电势实时跟随（自举于）扩散电阻局部电势，$\mathrm{p}^+$/n 阱结耗尽层宽度恒定在零偏值，同时结处于零偏附近而不会正偏导通。因此，扩散电阻 $R_1$ 自身由耗尽层调制引起的电压依赖性在一阶近似下被消除。

### 第 3 步 — 对分压电路行为的影响

$R_1$ 与 $R_{\text{n-well}}$ 在 $v_{in}$ 与 $v_{out}$ 之间并联后，空载分压关系变为

$$
v_{out} = v_{in}\,\frac{R_2}{(R_1 \parallel R_{\text{n-well}}) + R_2}.
$$

一阶近似下 $R_1$ 自身不再随电压变化，若并联 n 阱支路的残余电压依赖性可忽略，则 $v_{out}$ 成为 $v_{in}$ 的线性函数。由于 $R_1 \parallel R_{\text{n-well}} < R_1 = 10\ \mathrm{k\Omega}$，若不重新调整电阻版图尺寸以恢复 $R_1 \parallel R_{\text{n-well}} = 10\ \mathrm{k\Omega}$，在 $v_{in} = 2.5\ \mathrm{V}$ 时输出电压 $v_{out}$ 会略高于 $1.25\ \mathrm{V}$。

### 第 4 步 — 二阶电路折中效应与并联净电压系数

- 并联 n 阱自身的非线性：n 阱与接地的 $\mathrm{p}^-$ 衬底之间仍构成反偏结（反偏电压即信号电势 $v_{\text{well}}(x)$），因此 $R_{\text{n-well}}$ 自身仍具有较大的电压系数 $K_{\text{n-well}}$。对并联关系 $1/R_{\text{eq}} = 1/R_1 + 1/R_{\text{n-well}}$ 关于电压求导，并代入自举后 $dR_1/dV \approx 0$，可得并联组合的等效电压系数：

$$
K_{\text{eq}} = \frac{1}{R_{\text{eq}}}\frac{dR_{\text{eq}}}{dV} \approx \frac{R_1}{R_1 + R_{\text{n-well}}}\,K_{\text{n-well}}.
$$

由此可见，仅当 $R_{\text{n-well}}/R_1 > K_{\text{n-well}}/K_1 - 1$ 时整体等效电压系数才会小于原 $K_1 = 200\ \mathrm{ppm/V}$，且仅当 $R_{\text{n-well}}/R_1 \gg K_{\text{n-well}}/K_1 - 1$ 时残余非线性才远小于原 $K_1$。虽然 n 阱方块电阻（约 $1\ \mathrm{k\Omega/\square}$）约为 $\mathrm{p}^+$ 扩散区（约 $100\ \mathrm{\Omega/\square}$）的 $10$ 倍，但版图上 n 阱必须包围 $\mathrm{p}^+$ 条（$W_{\text{well}} > W_{p^+}$），故 $R_{\text{n-well}}/R_1$ 往往仅约 $3\text{–}10$；而典型 CMOS 中 $K_{\text{n-well}}$ 常达 $5000\text{–}10000\ \mathrm{ppm/V}$（为 $K_1$ 的 $25\text{–}50$ 倍）。因此若 $R_{\text{n-well}}$ 不够大，并联组合 $R_1 \parallel R_{\text{n-well}}$ 的净电压系数 $K_{\text{eq}}$ 未必更小，甚至可能超过 $200\ \mathrm{ppm/V}$。
- 寄生电容负载：n 阱接固定 $5\ \mathrm{V}$ 时阱-衬底电容对交流信号接地而不加载输入，改为自举连接后，面积较大的 n 阱/$\mathrm{p}^-$ 衬底结电容直接挂在信号节点 $v_{in}$ 与 $v_{out}$ 上成为寄生电容负载（而 $\mathrm{p}^+$/n 阱结电容虽处于零偏最大值，但因两侧电位同步变化、交流压差近乎为零而无害）。

综上，图 P2.4-7 的连接在一阶上基本消除了扩散电阻 $R_1$ 自身的耗尽层调制电压依赖性，代价是并联了 $R_{\text{n-well}}$（使总阻值略有下降，且其自身电压系数引入 $K_{\text{eq}} \approx [R_1/(R_1 + R_{\text{n-well}})]K_{\text{n-well}}$，视工艺参数而定未必小于原 $K_1$ 甚至可能增大）并增加了对衬底的信号通路寄生电容。
