# 详细步骤 - A092

找出版图中哪些寄生电阻会改变电流镜的比值：只有各晶体管源极通路上的电阻才起作用，因为它会从栅源电压中扣除。数出每个沟道到公共 GRD 接触孔之间的 n⁺ 扩散区方块数，再计算由此造成的栅驱动差异和输出电流。

### 第 1 步 — 哪些电阻起作用

- 栅极不取直流电流，因此多晶硅电阻和栅接触电阻上没有压降。
- 两个晶体管都饱和，且 $V_{DS1}=V_{DS2}$（题设），因此漏极一侧的电阻不改变电流。虽然 M1 的二极管连接金属接在其漏极扩散区电阻（约 $20\ \Omega$）之上的漏极接触焊盘处，但恒定输入电流 $I_{in}=100\ \mu\mathrm{A}$ 唯一确定了 M1 沟道两端的 $V_{GS1}$，漏极电阻只会使 M1 内部漏极电位比 $V_G$ 低约 $2\ \mathrm{mV}$，器件仍深处饱和区（$V_T = 0.7\ \mathrm{V} \gg 2\ \mathrm{mV}$）。
- 四个 GRD 接触孔（各 $4\ \Omega$，并联为 $1\ \Omega$）对称排布在右下方 $10\ \mu\mathrm{m}\times 10\ \mu\mathrm{m}$ 的 n⁺ 方块内，共同流过 $I_{in}+I_{out}$，使两个源极同样抬高，在 $V_{GS2}-V_{GS1}$ 中相互抵消。

剩下的是从各沟道源极边缘到接触孔阵列的 n⁺ 扩散区电阻。源极电阻 $R_{Si}$ 会减小有效驱动电压，$V_{GS,i}^{\text{eff}}=V_G-I_iR_{Si}$，因此 $R_{S1}\ne R_{S2}$ 会使电流镜失衡。

### 第 2 步 — 源极通路电阻

两条通路上源扩散区的宽度都是 $10\ \mu\mathrm{m}$；方块电阻 $R_\square=35\ \Omega/\mathrm{sq}$，拐角方块按 $0.5$ 计：

| 通路 | 各段（宽 $10\ \mu\mathrm{m}$） | 方块数 | 电阻 |
|---|---|---|---|
| M1（左）到接触孔 | 向下 $5\ \mu\mathrm{m}$（$0.5$），$10\times 10\ \mu\mathrm{m}$ 拐角（$0.5$），沿底部条带 $10\ \mu\mathrm{m}$（$1.0$），到左侧接触孔列 $2\ \mu\mathrm{m}$（$0.2$） | $\approx 2.2$ | $2.2\times35\ \Omega=77\ \Omega$ |
| M2（右）到接触孔 | 直接向下 $7\ \mu\mathrm{m}$ 到上方接触孔行（$5\ \mu\mathrm{m}$ 竖段 + $2\ \mu\mathrm{m}$ 到接触孔） | $\approx 0.7$ | $0.7\times35\ \Omega=24.5\ \Omega$ |

由于 $5\ \mu\mathrm{m}$ 竖段以及进入对称 $2\times 2$ 接触孔阵列的 $2\ \mu\mathrm{m}$ 入口对两管完全相同，M1 多出的电阻纯粹来自 $90^\circ$ 拐角（$0.5\ \mathrm{sq}$）与底部 $10\ \mu\mathrm{m}$ 横向条带（$1.0\ \mathrm{sq}$）：

$$
\Delta R = R_{S1} - R_{S2} = 77\ \Omega - 24.5\ \Omega = 52.5\ \Omega \quad (1.5\ \mathrm{sq}).
$$

在 $I_{in}=100\ \mu\mathrm{A}$ 下，M1 的源极比 M2 的源极高 $(100\ \mu\mathrm{A})(52.5\ \Omega)=5.25\ \mathrm{mV}$（相对于公共接触节点）。

### 第 3 步 — 输出电流

$\beta=K'W/L=(110\ \mu\mathrm{A/V^2})(10/2)=550\ \mu\mathrm{A/V^2}$，M1 在 $I_{in}=100\ \mu\mathrm{A}$ 下沟道两端所需的过驱动电压为

$$
V_{ON}=\sqrt{\frac{2I_{in}}{\beta}}=\sqrt{\frac{2(100\ \mu\mathrm{A})}{550\ \mu\mathrm{A/V^2}}}=0.6030\ \mathrm{V}.
$$

以公共接触节点为参考，其栅压因此为

$$
V_G-V_T=V_{ON}+I_{in}R_{S1}=0.6030\ \mathrm{V}+(100\ \mu\mathrm{A})(77\ \Omega)=0.6107\ \mathrm{V}.
$$

M2 的栅压相同，但源极压降较小：

$$
I_{out}=\frac{\beta}{2}\big(V_G-V_T-I_{out}R_{S2}\big)^2=(275\ \mu\mathrm{A/V^2})\big(0.6107\ \mathrm{V}-I_{out}(24.5\ \Omega)\big)^2,
$$

取物理根（满足 $V_G - V_T - I_{out}R_{S2} > 0$）解得

$$
I_{out}=101.73\ \mu\mathrm{A}\approx 101.7\ \mu\mathrm{A}.
$$

作为小信号校核，$g_m = 2I_{in}/V_{ON} = 331.7\ \mu\mathrm{S}$，对 $V_{GS2} - V_{GS1} = I_{in}\Delta R - \Delta I\,R_{S2}$ 线性化可得

$$
\frac{\Delta I}{I_{in}}\approx\frac{g_m\Delta R}{1+g_m R_{S2}}=\frac{(331.7\ \mu\mathrm{S})(52.5\ \Omega)}{1+(331.7\ \mu\mathrm{S})(24.5\ \Omega)}=\frac{0.0174}{1.0081}=1.73\%\approx 1.7\%,
$$

由于 $g_m R_{S2}\approx 0.008\ll 1$，可进一步简化为 $g_m\Delta R = 1.74\%$，与精确平方律解高度一致。

### 第 4 步 — 解释

输出约偏高 $1.7\%$，$I_{out}\approx 101.7\ \mu\mathrm{A}$（对精确版图几何做二维电阻薄层计算得到自电阻约 $83\ \Omega$ 和 $28\ \Omega$，$\Delta R \approx 55\ \Omega$，$I_{out}\approx 101.8\ \mu\mathrm{A}$），原因是输入器件的源极电流必须流过更多的 n⁺ 扩散区才能到达接地接触孔。若两个源极经相等的扩散通路到达地线金属（例如在每个源极旁对称地放置接触孔），该误差即可消除。
