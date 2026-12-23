# 详细步骤 - A310

保持电源固定，用右上方求和信号源阶跃改变被测运放的输出。负反馈伺服环路随即为每个输出电平提供被测运放恰好所需的输入电压，而电阻分压器把这一微伏级的输入在 $v_{OS}$ 处放大 $1001$ 倍呈现出来。输出阶跃与输入阶跃之比即为开环直流增益；取两种设置之差可消除输入失调电压。

### 第 1 步 — 测量步骤

1. 把与 $V_{DD}$ 和 $V_{SS}$ 串联的两个 $v_{SET}$ 源置零并保持不变，使两电源轨固定在 $+V_{DD}$ 和 $-V_{SS}$（将两者固定在线性共模与输出范围内的另一恒定值 $V_0$ 同样可行：按图示极性，$V_{\text{rail}+} = V_{DD} + V_0$、$V_{\text{rail}-} = -V_{SS} + V_0$，总电源电压 $V_{DD} + V_{SS}$ 保持不变，而输入共模电平相对电源中点偏移 $-V_0$）。
2. 把右上方 $v_{SET}$ 设为 $+1\ \mathrm{V}$（或线性输出区内的任一选定值 $v_{SET,1}$），记录 $v_{OS}$ 为 $V_{OS+}$。
3. 再将右上方 $v_{SET}$ 设为 $-1\ \mathrm{V}$（或 $v_{SET,2}$），记录 $V_{OS-}$。
4. 计算 $A_v = 1001\,\Delta v_{SET}/\Delta v_{OS} = 2002\ \mathrm{V}/|V_{OS+}-V_{OS-}| \approx 2000\ \mathrm{V}/|V_{OS+}-V_{OS-}|$。

### 第 2 步 — 负反馈伺服环路迫使 $v_{OUT}=v_{SET}$

先验证双运放环路的反馈极性：若 $v_{OS}$ 增大，则经分压器送入被测运放同相（`+`）输入端的 $v_I = v_{OS}/1001$ 增大，使 $v_{OUT}$ 升高；经竖直的 $100\ \mathrm{k\Omega}$ 电阻后，辅助运放反相（`−`）输入端电位升高，从而拉低 $v_{OS}$。因此该环路为负反馈，其直流环路增益大小为

$$
|T| = \frac{10\ \Omega}{10\ \mathrm{k\Omega} + 10\ \Omega}\,A_v\,\frac{100\ \mathrm{k\Omega}}{100\ \mathrm{k\Omega} + 100\ \mathrm{k\Omega}}\,A_{\text{aux}} = \frac{A_v A_{\text{aux}}}{2002} \gg 1.
$$

由于辅助运放同相输入端接地且 $|T| \gg 1$，其反相输入端为虚地（$v_{-,\text{aux}} \approx 0$）。右上方信号源的负端接在水平 $100\ \mathrm{k\Omega}$ 电阻端，故该端电位为 $-v_{SET}$；在辅助运放反相输入端列 KCL 得

$$
\frac{v_{OUT}}{100\ \mathrm{k\Omega}} + \frac{-v_{SET}}{100\ \mathrm{k\Omega}} = 0 \;\Rightarrow\; v_{OUT} = v_{SET}.
$$

若辅助运放本身存在输入失调 $V_{\text{off,aux}}$，它仅使 $v_{OUT}$ 产生恒定偏移 $-2V_{\text{off,aux}}$（即 $v_{OUT} = v_{SET} - 2V_{\text{off,aux}}$），在两次读数相减时会完全抵消；有限的 $A_{\text{aux}}$ 引入的相对增益误差仅为 $1/|T| = 2002/(A_v A_{\text{aux}})$，可忽略。此时两电源轨固定，因此阶跃改变右上方 $v_{SET}$ 产生的是输出相对于电源的真实摆动。

### 第 3 步 — 被测运放所需的输入

设被测运放开环直流增益为 $A_v$、输入失调为 $V_{off}$，因其反相输入端接地、同相输入端为 $v_I$，有 $v_{OUT} = A_v(v_I - V_{off})$，于是

$$
v_I = \frac{v_{OUT}}{A_v} + V_{off} = \frac{v_{SET}}{A_v} + V_{off}.
$$

伺服环路自动提供恰好所需的输入，并使被测运放保持在线性区，无需手动调零。忽略 CMOS 被测运放的输入偏置电流，$10\ \mathrm{k\Omega}/10\ \Omega$ 分压器给出 $v_{OS} = \frac{10\ \mathrm{k\Omega} + 10\ \Omega}{10\ \Omega}\,v_I = 1001\,v_I$：

$$
v_{OS} = 1001\left(\frac{v_{SET}}{A_v} + V_{off}\right).
$$

### 第 4 步 — 失调抵消、增益公式与实际检验

两次读数相减同时消除 $V_{off}$ 以及辅助运放的恒定失调偏移：

$$
V_{OS+} - V_{OS-} = \frac{1001\,(2\ \mathrm{V})}{A_v} \;\Rightarrow\; A_v = \frac{2002\ \mathrm{V}}{|V_{OS+}-V_{OS-}|} = 1001\,\frac{\Delta v_{OUT}}{\Delta v_{OS}} = 1001\,\frac{\Delta v_{SET}}{\Delta v_{OS}}.
$$

这是 $\pm 1\ \mathrm{V}$ 输出摆幅上的平均增益；在选定输出电平附近采用更小的阶跃，可得到该处的局部小信号增益。应接入预定负载 $R_L$、$C_L$（注意接向虚地的竖直 $100\ \mathrm{k\Omega}$ 电阻与 $R_L$ 并联，等效直流负载为 $R_L \parallel 100\ \mathrm{k\Omega}$，当 $R_L \ll 100\ \mathrm{k\Omega}$ 时即等于 $R_L$），且辅助环路必须稳定（将辅助放大器接成积分器有助于稳定）。最后，若三个 $v_{SET}$ 信号源同时变化相同的量，按图 1 极性有 $V_{\text{rail}+} = V_{DD} + v_{SET}$、$V_{\text{rail}-} = -V_{SS} + v_{SET}$ 且 $v_{OUT} = v_{SET}$，两电源轨与输出同向平移使输出相对电源轨不变，仅输入共模电压相对电源轨偏移 $-v_{SET}$——这是同一测试电路的 CMRR 测量，而不是开环增益测量。
