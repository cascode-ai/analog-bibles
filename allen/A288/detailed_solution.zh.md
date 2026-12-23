# 详细步骤 - A288

利用观察法的标准结论，先求漏极接负载 $R_D$ 的共栅（共源共栅）晶体管从源极看进去的小信号电阻，再分别确定 MC1 和 MC2 的漏极负载 $R_D$。采用通常的观察法端口约定：所有晶体管均工作在饱和区，去掉 M1 和 M2 后分别单独驱动每个共源共栅管的源极，忽略体效应，且 $g_m r_{ds} \gg 1$。去掉 M1、M2 后，尾节点（M5 漏极）仅经 $r_{ds5}$ 接交流地并经直流偏置源 $V_{Bias}$ 连接无电流流过的 MC1/MC2 栅极，因而尾节点无交流电流注入，MC1 与 MC2 的栅极处于交流地。

### 第 1 步 — 共源共栅器件的源极电阻

在栅极交流接地的 n 沟道共栅晶体管源极加测试电压 $v_x$，设流入源极的测试电流为 $i_x$。因栅极电流为零，同一电流 $i_x$ 从漏极流出并流过漏极负载 $R_D$ 到交流地，故漏极电压 $v_d = i_x R_D$。在漏极列 KCL，注意到 $v_{gs} = -v_x$：

$$
i_x = g_m v_x + \frac{v_x - i_x R_D}{r_{ds}} \;\Rightarrow\; R_s = \frac{v_x}{i_x} = \frac{r_{ds} + R_D}{1 + g_m r_{ds}}.
$$

由此可见，漏极负载较小（$R_D \ll r_{ds}$）时 $R_s \approx 1/g_m$；而当漏极负载为共源共栅输出电阻量级 $g_m r_{ds}^2$ 时，$R_s$ 为 $r_{ds}$ 量级。

### 第 2 步 — 从 MC1 源极看进去的电阻

MC1 的漏极驱动由 M3 和 MC3 构成的宽摆幅 p 沟道共源共栅电流镜输入端：M3/M4 的栅极直接接 MC3 的漏极，MC3/MC4 的栅极接交流地 $V_{PBias2}$，M3 的源极接交流地 $V_{DD}$。

为求从 MC3 漏极向上看进去的负载电阻 $R_{D,C1}$，向 MC3 漏极（节点电压 $v_d = v_{g3}$）注入向上的测试电流 $i_d$。因 M3/M4 栅极无电流，全部电流 $i_d$ 从 MC3 源极流入 M3 漏极（节点电压 $v_{sC3}$）。由 MC3 与 M3 的小信号模型得：

$$
i_d = -g_{mC3} v_{sC3} + \frac{v_d - v_{sC3}}{r_{dsC3}} \;\Rightarrow\; v_{sC3} = \frac{v_d - i_d r_{dsC3}}{1 + g_{mC3} r_{dsC3}},
$$

$$
i_d = g_{m3} v_d + \frac{v_{sC3}}{r_{ds3}} \;\Rightarrow\; R_{D,C1} = \frac{v_d}{i_d} = \frac{r_{ds3} + r_{dsC3} + g_{mC3} r_{ds3} r_{dsC3}}{1 + g_{m3} r_{ds3}(1 + g_{mC3} r_{dsC3})} \approx \frac{1}{g_{m3}}.
$$

直观上看，从 MC3 漏极到 M3 栅极的负并联反馈将开环共源共栅电阻 $r_{ds3} + r_{dsC3} + g_{mC3} r_{ds3} r_{dsC3}$ 缩小了 $1 + g_{m3} r_{ds3}(1 + g_{mC3} r_{dsC3})$ 倍，因此电流镜输入端等效为电阻 $R_{D,C1} \approx 1/g_{m3}$ 的二极管连接负载。代入第 1 步公式，并利用 $1/g_{m3} \ll r_{dsC1}$ 与 $g_{mC1} r_{dsC1} \gg 1$，得：

$$
R_{s,C1} \approx \frac{r_{dsC1} + 1/g_{m3}}{1 + g_{mC1} r_{dsC1}} \approx \frac{1}{g_{mC1}}.
$$

### 第 3 步 — 从 MC2 源极看进去的电阻

$v_{o1}$ 开路且 MC1 源极开路（左支路无激励，故 $v_{g4} = v_{dC1} = 0$）时，M4 栅极与 MC4 栅极（$V_{PBias2}$）均处于交流地。MC2 漏极仅看到由 MC4 叠在 M4 上构成的 p 沟道共源共栅输出电阻：

$$
R_{D,C2} = r_{ds4} + r_{dsC4} + g_{mC4} r_{dsC4} r_{ds4} \approx g_{mC4} r_{dsC4} r_{ds4}.
$$

将 $R_{D,C2}$ 代入第 1 步公式，并利用 $g_m r_{ds} \gg 1$：

$$
R_{s,C2} = \frac{r_{dsC2} + r_{ds4} + r_{dsC4} + g_{mC4} r_{dsC4} r_{ds4}}{1 + g_{mC2} r_{dsC2}} \approx \frac{g_{mC4} r_{dsC4} r_{ds4}}{g_{mC2} r_{dsC2}} = r_{ds4}\cdot\frac{g_{mC4} r_{dsC4}}{g_{mC2} r_{dsC2}} \sim r_{ds},
$$

即 $r_{ds4}$ 乘以两个共源共栅器件本征增益之比。因此从 MC2 源极看进去呈现高阻，约为一个漏源电阻 $r_{ds}$ 的量级，而非 $1/g_{mC2}$：开路的高阻输出节点经 MC2 反射回源极时，仅被 MC2 的本征增益 $g_{mC2} r_{dsC2}$ 衰减了一次。
