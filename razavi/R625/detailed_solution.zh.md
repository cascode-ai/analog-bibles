# 详细步骤 - R625

**思路。** 经过输入失调存储后，残余的输入参考失调（input-referred offset）等于放大器自身的失调除以 $1 + A_v$。因此，需要求出在偏置电流、沟道长度和负载都不变的情况下，把输入对管宽度加倍后，放大器的失调 $V_{OS}$ 和增益 $A_v$ 如何变化；两者均按 $\sqrt{2}$ 因子变化，且都朝有利的方向变化。

### 第 1 步 — 输入失调存储后的残余失调

按 [图 1] 和 [图 2] 中的极性定义 $V_{XY} = V_X - V_Y$ 与 $V_{out} = V_{out,\text{top}} - V_{out,\text{bot}}$（上方输出端为反相端，标为 `−`；下方输出端为同相端，标为 `+`）。失调源 $V_{OS}$ 串联在输入端 $X$（`+` 接 $X$，`−` 接放大器 `+` 输入端），故放大器模型为 $V_{out} = -A_v(V_{XY} - V_{OS})$。在失调消除相，$S_3$、$S_4$ 构成单位增益负反馈，使得 $V_{XY} = V_{out}$，因此

$$
\begin{aligned}
V_{XY} &= -A_v(V_{XY} - V_{OS}),\\
V_{XY}(1 + A_v) &= A_vV_{OS},\\
V_{XY,0} &= \frac{A_v}{1 + A_v}V_{OS},
\end{aligned}
$$

这一电压由左极板接 $V_{CM}$ 的 $C_1$、$C_2$ 存储下来。在放大相 X 和 Y 浮空；忽略 $C_{in}$ 时，$V_{XY} = V_{XY,0} + V_{in}$：

$$
\begin{aligned}
V_{out} &= -A_v\left(\frac{A_v}{1 + A_v}V_{OS} + V_{in} - V_{OS}\right)\\
&= -A_v\left(V_{in} - \frac{V_{OS}}{1 + A_v}\right).
\end{aligned}
$$

输出为零的条件是

$$V_{OS,tot} = \frac{V_{OS}}{1 + A_v} \approx \frac{V_{OS}}{A_v}\quad(A_v \gg 1),$$

因此结果同时取决于 $V_{OS}$ 和 $A_v$，而二者都与输入对管的宽度有关。

### 第 2 步 — $W$ 加倍对过驱动电压和跨导（transconductance）的影响

在 $I_D$ 和 $L$ 不变的条件下（带撇号的量表示新设计；以下以 NMOS 输入对管为例，PMOS 输入对管的缩放规律完全相同）：

$$V_{ov} = \sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)}} \propto \frac{1}{\sqrt{W}} \quad\Longrightarrow\quad V_{ov}' = \frac{V_{ov}}{\sqrt{2}},$$

$$g_m = \sqrt{2\mu_nC_{ox}\frac{W}{L}I_D} \propto \sqrt{W} \quad\Longrightarrow\quad g_m' = \sqrt{2}\,g_m .$$

### 第 3 步 — 对放大器自身失调 $V_{OS}$ 的影响

对于电阻负载 $R_D$ 的差分对，互不相关的随机失配项按功率（均方值）叠加：

$$\overline{V_{OS}^2} = \overline{\Delta V_{TH}^2} + \left(\frac{V_{ov}}{2}\right)^2\left[\overline{\left(\frac{\Delta(W/L)}{W/L}\right)^2} + \overline{\left(\frac{\Delta R_D}{R_D}\right)^2}\right]$$

（常按最坏幅值形式写作 $V_{OS} = \Delta V_{TH} + \frac{V_{ov}}{2}\left[\frac{\Delta(W/L)}{W/L} + \frac{\Delta R_D}{R_D}\right]$）。各项缩放规律如下：

- **阈值失配。** 由 Pelgrom 面积律，$\sigma(\Delta V_{TH}) = A_{VTH}/\sqrt{WL}$。在 $L$ 固定时把 $W$ 加倍会使栅面积加倍，因此 $\Delta V_{TH}$ 减小为原来的 $1/\sqrt{2}$。
- **负载失配。** 对不变的电阻负载，$\Delta R_D/R_D$ 不变，而系数 $V_{ov}/2$ 减小为原来的 $1/\sqrt{2}$（第 2 步），故电阻负载项减小为原来的 $1/\sqrt{2}$。若采用不变的 PMOS 电流源（current source）负载，负载失配电流 $\Delta I_{D,P}$ 保持不变，折合到输入端为 $\Delta I_{D,P}/g_{mN}$——具体包括阈值失配项 $(g_{mP}/g_{mN})\Delta V_{TH,P}$ 与尺寸失配项 $(I_D/g_{mN})\frac{\Delta(W/L)_P}{(W/L)_P} = \frac{V_{ov,N}}{2}\frac{\Delta(W/L)_P}{(W/L)_P}$；由于 $g_{mN}$ 增大为原来的 $\sqrt{2}$ 倍，两项有源负载失配同样减小为原来的 $1/\sqrt{2}$。
- **输入对管 $W/L$（电流因子）失配。** 系数 $V_{ov}/2$ 减小为原来的 $1/\sqrt{2}$；按 Pelgrom 面积律，$\sigma(\Delta(W/L)/(W/L)) \propto 1/\sqrt{WL}$ 本身也减小为原来的 $1/\sqrt{2}$，因此该项实际减小为原来的 $1/(\sqrt{2}\cdot\sqrt{2}) = 1/2$（若把相对尺寸失配视为不变，则减小为原来的 $1/\sqrt{2}$）。

在典型的 CMOS 差分对中，阈值失配与负载失配占主导（所有主导项均减小为原来的 $1/\sqrt{2}$，而较小的输入对管 $W/L$ 失配项降幅更大），因此放大器自身的失调减小为

$$V_{OS}' \approx \frac{V_{OS}}{\sqrt{2}}$$

（若输入对管 $W/L$ 失配不可忽略，严格而言有 $V_{OS}' \lesssim V_{OS}/\sqrt{2}$）。

### 第 4 步 — 对增益 $A_v$ 的影响

$A_v = g_m R_{out}$，其中 $R_{out} = R_D \parallel r_O$（电流源负载时为 $r_{OP} \parallel r_O$），且 $r_O = 1/(\lambda I_D)$。偏置电流、沟道长度（因而 $\lambda$）和负载都不变，因此输出电阻（output resistance）$R_{out}$ 不变，于是

$$A_v' = \sqrt{2}\,A_v .$$

### 第 5 步 — 新的整体失调

当 $A_v \gg 1$ 时：

$$V_{OS,tot}' \approx \frac{V_{OS}'}{A_v'} = \frac{V_{OS}/\sqrt{2}}{\sqrt{2}\,A_v} = \frac{1}{2}\cdot\frac{V_{OS}}{A_v} = \frac{1}{2}V_{OS,tot}.$$

原设计的 $V_{OS,tot} = 1\ \mathrm{mV}$，因此

$$V_{OS,tot}' \approx \frac{1\ \mathrm{mV}}{2} = 0.5\ \mathrm{mV}.$$

**有限增益验算。** 保留“$1 +$”项，新旧失调之比为

$$\frac{V_{OS}'/(1 + \sqrt{2}\,A_v)}{V_{OS}/(1 + A_v)} = \frac{1 + A_v}{\sqrt{2} + 2A_v}.$$

| 原增益 $A_v$ | 10 | 30 | 100 | $\to\infty$ |
|---|---|---|---|---|
| 新的整体失调 | 0.51 mV | 0.50 mV | 0.50 mV | 0.50 mV |

对于任何合理的增益，答案都是 $0.5\ \mathrm{mV}$。

### 第 6 步 — 关于所忽略因素的说明

- **输入电容。** 设 $C_{in}$ 为原设计中每个输入节点（$X$、$Y$ 对交流地）的单端输入电容，且 $C_1 = C_2 = C$。由于放大相的电容分压器 $C/(C + C_{in})$ 会衰减输入信号 $V_{in}$，原残余失调为 $\frac{V_{OS}}{1 + A_v}\left(1 + \frac{C_{in}}{C}\right)$。把 $W$ 加倍会使 $C_{in}$ 增大为 $2C_{in}$（若计入米勒电容 $(1 + A_v)C_{gd}$，由于 $A_v$ 也增大为 $\sqrt{2}$ 倍，$C_{in}$ 的增幅还会更大），新残余失调对应因子变为 $1 + 2C_{in}/C$。因此相对于原设计的 $1\ \mathrm{mV}$，新旧失调之比会额外乘以 $\frac{1 + 2C_{in}/C}{1 + C_{in}/C}$；除非 $C \gg C_{in}$，否则会损失一部分改善效果。
- **电荷注入。** 实际中，$S_3$ 和 $S_4$ 注入电荷的失配往往是限制残余失调的因素。它不随放大器的 $V_{OS}$ 按比例变化，按题意此处忽略。

### 结果

$$V_{OS,tot}' \approx \frac{V_{OS}/\sqrt{2}}{1 + \sqrt{2}\,A_v} \approx \frac{1\ \mathrm{mV}}{\sqrt{2}\cdot\sqrt{2}} = 0.5\ \mathrm{mV}.$$

在电流不变的情况下把输入对管宽度加倍，会使放大器自身的失调减小为原来的约 $1/\sqrt{2}$（面积增大降低 $\Delta V_{TH}$；过驱动电压降低 / 跨导增大降低负载失配项和 $W/L$ 失配项），并使其增益增大为原来的 $\sqrt{2}$ 倍（$g_m \propto \sqrt{W}$）。因此，存储后的残余失调 $V_{OS}/(1 + A_v)$ 减半，约为 $0.5\ \mathrm{mV}$。

**常见错误。** 认为失调消除使结果与放大器无关，因而失调仍为 $1\ \mathrm{mV}$。存储环路只是把放大器的失调除以 $1 + A_v$。

**常见错误。** 只考虑两种效应中的一种，得到 $1\ \mathrm{mV}/\sqrt{2} \approx 0.71\ \mathrm{mV}$。$W$ 加倍既减小了失调，又增大了增益。

**常见错误。** 认为增益与 $W$ 成正比，从而得出 $0.25\ \mathrm{mV}$。对于电流恒定的平方律器件，$g_m$ 只按 $\sqrt{W}$ 增大。
