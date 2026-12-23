# 详细步骤 - A093

先识别 [图 1] 中哪些寄生电阻会影响直流电流比，直接依据版图网格量化源极通路的几何不对称性并推导电流误差灵敏度，再在版图中使两条源极通路相等且尽量短，从根源消除误差。

### 第 1 步 — 误差的原因

逐一分析版图中各处寄生电阻在直流工作下的影响：

- **栅极通路**：理想 MOSFET 栅极直流电流为零（$I_G = 0$），因此多晶硅栅条和左侧栅极接触孔上没有直流压降，M1 与 M2 处于相同的栅极电位 $V_G$。
- **漏极通路**：两管均工作在饱和区且 $V_{DS1} = V_{DS2}$（且除引向栅极的零电流金属连线外，两管的漏扩散区与漏接触孔版图完全对称），因此漏极侧电阻不改变直流电流。
- **公共 GRD 接触孔**：四个 GRD 接触孔位于同一块金属 1 焊盘下方，共同流过总电流 $I_{\mathrm{in}} + I_{\mathrm{out}}$；一阶近似下，其并联电阻使 $V_{S1}$ 与 $V_{S2}$ 同幅抬高，在差值 $V_{S1} - V_{S2}$ 中相互抵消。

真正导致电流镜失衡的是从两管沟道源极边缘到右下方 GRD 接触孔的 $\mathrm{n}^+$ 扩散区通路不对称。直接由 [图 1] 的 $1\ \mu\mathrm{m} \times 1\ \mu\mathrm{m}$ 网格读出尺寸：M1 和 M2 的画图尺寸均为 $W = 10\ \mu\mathrm{m}$、$L = 2\ \mu\mathrm{m}$，下方 $\mathrm{n}^+$ 源极竖臂与底部水平条带的宽度也均为 $10\ \mu\mathrm{m}$。按常规 $90^\circ$ 拐角约折合 $0.5$ 个方块计数：

| 通路（宽 $10\ \mu\mathrm{m}$） | 从沟道边缘到 GRD 接触孔的各段 | 方块数 $N_\square$ | 扩散电阻 |
|---|---|---|---|
| M1（左） | 向下 $5\ \mu\mathrm{m}$（$0.5$）、$10 \times 10\ \mu\mathrm{m}$ 拐角（约 $0.5$）、沿底部条带 $10\ \mu\mathrm{m}$（$1.0$）、到左侧接触孔边缘约 $2\ \mu\mathrm{m}$（约 $0.2$） | 约 $2.2$ | $R_{S1} \approx 2.2\,R_\square$ |
| M2（右） | 直接向下约 $7\ \mu\mathrm{m}$ 到上方接触孔边缘 | 约 $0.7$ | $R_{S2} \approx 0.7\,R_\square$ |

其中 $R_\square$ 为 $\mathrm{n}^+$ 扩散区方块电阻。因此 M1 比 M2 多出的源极扩散电阻为

$$
\Delta R_S = R_{S1} - R_{S2} \approx 1.5\,R_\square > 0
$$

（对该网格几何做二维电阻薄层数值计算可得 $\Delta R_S \approx 1.56\,R_\square$，与方块计数吻合）。

以公共 GRD 接触节点为参考，$V_{S1} = I_{\mathrm{in}} R_{S1}$，$V_{S2} = I_{\mathrm{out}} R_{S2}$。在相同栅压 $V_G$ 下，记 $\Delta I = I_{\mathrm{out}} - I_{\mathrm{in}}$，两管栅源电压之差为

$$
V_{GS2} - V_{GS1} = (V_G - V_{S2}) - (V_G - V_{S1}) = V_{S1} - V_{S2} = I_{\mathrm{in}}\,\Delta R_S - \Delta I\,R_{S2}.
$$

采用饱和区平方律模型 $I_D = \frac{1}{2}K'(W/L)(V_{GS} - V_T)^2$，在 M1 工作点附近作一阶展开（$\Delta I \approx g_m (V_{GS2} - V_{GS1})$，跨导 $g_m = 2 I_{\mathrm{in}} / (V_{GS1} - V_T)$），解出 $\Delta I$ 得

$$
\Delta I \approx g_m\,(I_{\mathrm{in}}\,\Delta R_S - \Delta I\,R_{S2})
\quad\Longrightarrow\quad
\frac{\Delta I}{I_{\mathrm{in}}} \approx \frac{g_m\,\Delta R_S}{1 + g_m R_{S2}}.
$$

当 $g_m R_{S2} \ll 1$ 时，上式简化为

$$
\frac{\Delta I}{I_{\mathrm{in}}} \approx g_m\,\Delta R_S = \frac{2 I_{\mathrm{in}}}{V_{GS1} - V_T}\,\Delta R_S.
$$

由于 $\Delta R_S > 0$，M1 的源极负反馈强于 M2（$V_{S1} > V_{S2}$），从而 M2 获得更大的栅源驱动电压，导致 $I_{\mathrm{out}} > I_{\mathrm{in}}$。此外，[图 1] 显示两个 NMOS 管位于同一 p 阱中；若 p 阱接 GRD，则 $V_{SB1} = V_{S1} > V_{S2} = V_{SB2}$ 会通过体效应使 $V_{T1}$ 略高于 $V_{T2}$，等效于将上式中的 $g_m$ 替换为 $g_m + g_{mb}$，沿同一方向进一步抬高 $I_{\mathrm{out}}$。

*数值量级示例*：本题未给出工艺与偏置参数；若取典型 CMOS 参数（$R_\square = 35\ \Omega/\mathrm{sq}$、$K' = 110\ \mu\mathrm{A/V^2}$、$I_{\mathrm{in}} = 100\ \mu\mathrm{A}$，配合图中 $W/L = 10\ \mu\mathrm{m} / 2\ \mu\mathrm{m} = 5$），则 $R_{S1} \approx 77\ \Omega$、$R_{S2} \approx 24.5\ \Omega$、$\Delta R_S \approx 52.5\ \Omega$，$V_{GS1} - V_T = \sqrt{2 I_{\mathrm{in}} / [K'(W/L)]} \approx 0.603\ \mathrm{V}$，$g_m \approx 332\ \mu\mathrm{S}$ 且 $g_m R_{S2} \approx 0.0081 \ll 1$，可得 $\Delta I / I_{\mathrm{in}} \approx 1.7\%$（$I_{\mathrm{out}} \approx 101.7\ \mu\mathrm{A}$）。

### 第 2 步 — 版图改进措施

一旦实现 $V_{S1} = V_{S2}$，栅源驱动差异与体效应差异将同时消除。因此核心解决办法是在版图中使 M1 与 M2 的源极电阻相等且尽量小：

- **沿每个源极紧贴布置专用 GRD 接触孔并用金属对称短接（首选）**：紧贴 M1 和 M2 的源极边缘各放置一排完全相同的接触孔（数目相同、到多晶硅栅边缘的距离相同），并用低阻金属对称连接到 GRD（例如在两管中点处引出 GRD 金属总线）。这样源极电流仅在扩散区中流过极短且完全相同的距离（例如将接触孔布置在距栅边缘 $2\ \mu\mathrm{m}$ 处，可把每条源扩散通路降至约 $0.3$ 个方块且 $\Delta R_S = 0$），同时消除系统失配并降低对接触孔或方块电阻随机失配的敏感度。
- **关于 GRD 连接对称布置相同器件，或采用叉指/共质心结构**：在保持两管相同竖直漏源朝向的前提下，即便保留底部 $\mathrm{n}^+$ 条带，仅将四个 GRD 接触孔移至 M1 与 M2 正中央也能使两条扩散通路对称相等（$\Delta R_S = 0$），只是公共源极电阻仍高于在各源极旁就近打孔的方案。若需更高匹配精度，可将 M1 与 M2 拆分为多根相同的栅指，按叉指或共质心方式排列（例如 M1–M2–M2–M1，并在外侧加虚拟栅指），共用紧贴布置接触孔并用金属短接的源区，既可均衡源极电阻，又能抵消一阶工艺与温度梯度。
- **避免让电流流过长的扩散区走线**：由于 $\mathrm{n}^+$ 扩散区方块电阻比金属高出几个数量级，应采用短而宽的源扩散区，沿整个沟道宽度 $W$ 布置多个接触孔，并在扩散区上方使用金属层走线。

### 第 3 步 — 次要的电路层面措施

由 $\Delta I / I_{\mathrm{in}} \approx g_m\,\Delta R_S / (1 + g_m R_{S2})$ 可知，电路层面有两种辅助手段可降低对残余电阻失配 $\Delta R_S$ 的灵敏度：

- **增大过驱动电压（$V_{GS} - V_T$）**：在给定电流 $I_{\mathrm{in}}$ 下，增大 $V_{GS} - V_T$（减小 $g_m / I_{\mathrm{in}}$）会降低 $g_m$，从而减小固定 $\Delta R_S$ 引起的相对电流误差。
- **有意串联相等的源极负反馈电阻（$R_{\mathrm{deg}}$）**：在两管源极中串联一对匹配的电阻 $R_{\mathrm{deg}}$，$\Delta R_S$ 保持不变，但分母中的 $R_{S2}$ 增大为 $R_{S2} + R_{\mathrm{deg}}$：

$$
\frac{\Delta I}{I_{\mathrm{in}}} \approx \frac{g_m\,\Delta R_S}{1 + g_m(R_{S2} + R_{\mathrm{deg}})} \approx \frac{\Delta R_S}{R_{\mathrm{deg}}} \qquad (g_m R_{\mathrm{deg}} \gg 1),
$$

从而淹没微小的版图失配 $\Delta R_S$（前提是所加两只负反馈电阻自身匹配良好）。

这两种电路层面措施都会消耗可用电压裕度（抬高最小输出电压），且只能削弱而不能彻底消除误差；在版图中使源极扩散通路相等并尽量短，才能在不牺牲电压裕度的情况下从物理根源上消除系统误差。
