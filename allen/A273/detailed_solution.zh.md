# 详细步骤 - A273

输出下降（$dv_{\mathrm{out}}/dt < 0$）时可能在两处受限：内部，第一级最多只能向 $C_c$ 注入尾电流 $I_5$；输出端，M6 截止，电流沉 M7 必须同时吸收来自 $C_L$ 的放电电流以及由第一级经 $C_c$ 流入输出节点的电流。负压摆率取两者中较小的限制值。

### 第 1 步 — 内部（补偿电容）限制

施加负向大差分输入阶跃（$v_{\mathrm{in}} = v_+ - v_- < 0$，即 M1 栅压远高于 M2 栅压）时，尾电流 $I_5$ 全部流经 M1，而 M2 截止（$i_{D2} = 0$）。PMOS 电流镜 M3–M4 将 $i_{D1} = I_5$ 镜像到 M4，因此 M4 最多只能向第一级输出节点（M6 栅极 $v_1$）即 $C_c$ 左极板注入电流 $I_5$。在内部受限压摆期间 $v_1$ 变化很小（$dv_1/dt \approx 0$），流过 $C_c$ 指向输出节点的电流为 $i_c = C_c\,d(v_1 - v_{\mathrm{out}})/dt \approx -C_c\,dv_{\mathrm{out}}/dt$，由此得到内部下降速率限制：

$$
SR_{\mathrm{int}}=\frac{I_5}{C_c}=\frac{45.7\ \mu\mathrm{A}}{5\ \mathrm{pF}}=9.14\ \mathrm{V/\mu s}\approx 9.1\ \mathrm{V/\mu s}.
$$

### 第 2 步 — 输出级限制

为求输出级所能支持的最大下降速率，令 $v_1$ 升高直至 p 沟道输出管 M6 截止（$i_{D6} = 0$）。n 沟道电流沉 M7 从输出节点抽取固定的电流 $I_7$；对输出节点 $v_{\mathrm{out}}$ 列 KCL，该电流等于来自 $C_L$ 的放电电流（$-C_L\,dv_{\mathrm{out}}/dt > 0$）与由第一级经 $C_c$ 流入的电流 $i_c$ 之和：

$$
-C_L\frac{dv_{\mathrm{out}}}{dt} + i_c = I_7.
$$

教材中常见两种输出级限制模型：

1. **恒定 $I_5$ 模型（M4 处于饱和区提供 $C_c$ 电流）：** 取第一级最大输出电流 $i_c = I_5$，得

$$
C_L\frac{dv_{\mathrm{out}}}{dt}=-(I_7-I_5)\;\Rightarrow\;
SR_{\mathrm{out}}=\frac{I_7-I_5}{C_L}=\frac{(228-45.7)\ \mu\mathrm{A}}{20\ \mathrm{pF}}=\frac{182.3\ \mu\mathrm{A}}{20\ \mathrm{pF}}=9.115\ \mathrm{V/\mu s}\approx 9.1\ \mathrm{V/\mu s}.
$$

2. **第一级节点钳位模型（持续输出受限压摆时 M4 进入线性区）：** 当 $I_7 < I_5(1 + C_L/C_c)$ 时，$v_1$ 会升高直至 M4 在 $+1.5\ \mathrm{V}$ 附近进入线性区（$dv_1/dt \approx 0$），使 $i_c$ 降至 $-C_c\,dv_{\mathrm{out}}/dt < I_5$，此时 M7 对并联的 $C_L$ 与 $C_c$ 放电：

$$
-(C_L+C_c)\frac{dv_{\mathrm{out}}}{dt}=I_7\;\Rightarrow\;
SR_{\mathrm{out}}=\frac{I_7}{C_L+C_c}=\frac{228\ \mu\mathrm{A}}{25\ \mathrm{pF}}=9.12\ \mathrm{V/\mu s}\approx 9.1\ \mathrm{V/\mu s}.
$$

尽管在 $I_7 < I_5(1 + C_L/C_c)$ 时这两种输出限制表达式数值不同（前者对应 M4 仍饱和时的初始斜率，后者对应 $v_1$ 钳位在 $+1.5\ \mathrm{V}$ 附近后的持续压摆率），但它们与内部限制 $I_5/C_c$ 相等的交界条件完全相同，均为

$$
I_7 = I_5\!\left(1 + \frac{C_L}{C_c}\right).
$$

（若 $I_7$ 大于该阈值，M6 会保持轻微导通以吸收多余电流 $I_7 - I_5(1 + C_L/C_c)$，此时压摆率仍受内部限制，为 $I_5/C_c$。）

### 第 3 步 — 负压摆率

由图 1 的偏置镜像尺寸比 $(W/L)_7/(W/L)_5 = 10/2 = 5$ 可知设计上满足 $I_7 = 5I_5$（按题给三位有效数字，$I_7 = 228\ \mu\mathrm{A} \approx 5I_5 = 228.5\ \mu\mathrm{A}$），且 $C_L = 4C_c$。因此交界条件 $I_7 = I_5(1 + C_L/C_c)$ 在舍入精度内成立，两个限制重合：

$$
SR^-=\min\!\left[\frac{I_5}{C_c},\ \frac{I_7-I_5}{C_L}\right]=\min(9.14,\ 9.115)\ \mathrm{V/\mu s}\approx 9.1\ \mathrm{V/\mu s}
$$

（同样地，$\min[I_5/C_c,\ I_7/(C_L+C_c)] = \min(9.14,\ 9.12)\ \mathrm{V/\mu s} \approx 9.1\ \mathrm{V/\mu s}$）。
