# 详细步骤 - R456

**思路。** 差分输入为零时第一级处于平衡状态，$V_Y = V_X = V_{GS3}$。节点 Y 是 $M_5$ 的栅极，因此只有当 $V_{GS3}$ 等于它所需的 $V_{GS5}$ 时，$M_5$ 才会流过预定的 1 mA；对于源极接地且工作在饱和区的 NMOS 器件（忽略沟道长度调制，$\lambda = 0$），栅源电压相等意味着电流密度 $I_D/(W/L)$ 相等，由此确定 $(W/L)_3 = (W/L)_4$。

### 第 1 步 — Y 处的电压、$M_5$ 所需的电压与工作区

$V_{in} = 0$ 时，$M_7$ 提供的 1 mA 尾电流（tail current）平均分配到差分对的两条支路：

$$I_{D1} = I_{D2} = I_{D3} = I_{D4} = 0.5\ \mathrm{mA}.$$

取 $M_3$ 和 $M_4$ 完全相同，即 $(W/L)_4 = (W/L)_3$，二者栅极电压相同（均为节点 X）、源极接地且流过的漏极电流相等，因此由对称性，它们的漏极电压也相等：

$$V_Y = V_X = V_{GS3}.$$

$M_3$、$M_4$ 与 $M_5$ 的源极均接地（$V_{SB} = 0$），都没有体效应（body effect），因此三者具有相同的阈值电压 $V_{TH} = V_{TH0} = 0.7$ V。$M_5$ 在 $(W/L)_5 = 239$ 下流过 $I_{D5} = 1$ mA，即 $V_{ov5} = 0.25$ V：

$$V_{GS5} = V_{TH0} + V_{ov5} = 0.7\ \mathrm{V} + 0.25\ \mathrm{V} = 0.95\ \mathrm{V}.$$

由于 $V_{GS5} = V_Y = V_{GS3}$ 且 $V_{TH3} = V_{TH5} = V_{TH0}$，设计条件为

$$V_{GS3} = 0.95\ \mathrm{V}, \qquad\text{即}\qquad V_{ov3} = V_{ov5} = 0.25\ \mathrm{V}.$$

工作区检查：$M_3$ 为二极管连接，$V_{DS3} = V_{GS3} = 0.95\ \mathrm{V} > V_{ov3} = 0.25\ \mathrm{V}$，处于饱和区；$M_4$ 的 $V_{DS4} = V_Y = V_X = 0.95\ \mathrm{V} > V_{ov4} = 0.25\ \mathrm{V}$，处于饱和区；$M_5$ 只要满足 $V_{out} \ge V_{ov5} = 0.25\ \mathrm{V}$ 即处于饱和区。

### 第 2 步 — 电流密度论证

忽略沟道长度调制（题中未给 $\lambda$，取 $\lambda = 0$），NMOS 器件在饱和区的长沟道平方律（square law）方程为

$$I_D = \frac{1}{2}\mu_nC_{ox}\left(\frac{W}{L}\right)V_{ov}^2 \quad\Longrightarrow\quad V_{ov} = \sqrt{\frac{2}{\mu_nC_{ox}}\cdot\frac{I_D}{W/L}} ,$$

其中 $V_{ov} = V_{GS} - V_{TH0}$。因此两个源极接地且工作在饱和区的 NMOS 器件具有相同 $V_{GS}$（及相同 $V_{ov}$）的充要条件是它们的电流密度相等：

$$
\begin{aligned}
\frac{I_{D3}}{(W/L)_3} &= \frac{I_{D5}}{(W/L)_5}\\
\left(\frac{W}{L}\right)_3 = \left(\frac{W}{L}\right)_4 &= \frac{I_{D3}}{I_{D5}}\left(\frac{W}{L}\right)_5 = \frac{0.5\ \mathrm{mA}}{1\ \mathrm{mA}}\times239 = 119.5 .
\end{aligned}
$$

### 第 3 步 — 直接用平方律计算（验证）

将 $I_{D3} = 0.5\ \mathrm{mA}$、$\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$ 和 $V_{ov3} = 0.25\ \mathrm{V}$ 直接代入饱和区平方律：

$$
\begin{aligned}
\left(\frac{W}{L}\right)_3 = \left(\frac{W}{L}\right)_4 &= \frac{2I_{D3}}{\mu_nC_{ox}V_{ov3}^2}\\
&= \frac{2\,(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(0.25\ \mathrm{V})^2}\\
&= \frac{1\times10^{-3}\ \mathrm{A}}{(134\times10^{-6}\ \mathrm{A/V^2})(0.0625\ \mathrm{V^2})}\\
&= \frac{1\times10^{-3}\ \mathrm{A}}{8.375\times10^{-6}\ \mathrm{A}}\\
&\approx 119.4 \approx 119 .
\end{aligned}
$$

第 2 步的 $119.5$ 与第 3 步的 $119.4$ 之间仅差 $0.1$，完全源于舍入：题给的 $(W/L)_5 = 239$ 是由 $2(1\ \mathrm{mA})/[(134\ \mu\mathrm{A/V^2})(0.25\ \mathrm{V})^2] \approx 238.8$ 舍入而得。

取 $L_{eff} = 0.5\ \mu\mathrm{m}$ 并保留未舍入中间值：$W_3 = W_4 = 119.4\times0.5\ \mu\mathrm{m} \approx 59.7\ \mu\mathrm{m} \approx 60\ \mu\mathrm{m}$（若由 $119.5$ 计算则为 $119.5\times0.5\ \mu\mathrm{m} = 59.75\ \mu\mathrm{m} \approx 60\ \mu\mathrm{m}$）。

### 第 4 步 — 这一条件的作用

此时 $M_3$ 和 $M_5$ 通过 $M_4$（它在 Y 处重现 $V_X$）构成一个比例为 $(W/L)_5/(W/L)_3 = 2$ 的电流镜（current mirror），把 $M_3$ 中的 0.5 mA 镜像为 $M_5$ 中的 1 mA。

如果改为让 $M_3$（及 $M_4$）与 $M_5$ 相同，即 $(W/L)_3 = 239$，则它在 0.5 mA 下的过驱动电压会减小为原来的 $1/\sqrt{2}$：

$$V_{ov3} = \sqrt{\frac{2\,(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(239)}} = \sqrt{0.03122}\ \mathrm{V} \approx 0.177\ \mathrm{V},$$

因此输入为零时 $V_X = V_Y \approx 0.7 + 0.177 = 0.877$ V。由于此时 $M_5$ 与 $M_3$ 构成 1:1 镜像（等价地 $V_{ov5} = V_{ov3} \approx V_{ov5,\text{nom}}/\sqrt{2}$），$M_5$ 只能流过

$$I_{D5} \approx 1\ \mathrm{mA}\times\left(\frac{0.177\ \mathrm{V}}{0.25\ \mathrm{V}}\right)^2 \approx 0.5\ \mathrm{mA},$$

这只是 $M_6$ 所提供电流的一半（由 $(W/L)_5/(W/L)_3 = 1$ 精确为 $0.5\ \mathrm{mA}$）。要恢复 $M_5$ 中的 1 mA，节点 Y 必须升高约 $0.25 - 0.177 = 0.073$ V（即比 X 高约 $0.073$ V），对应约 $0.073\ \mathrm{V}/A_1$ 的差分输入，对于约 20 的第一级增益来说为几毫伏：这就是**系统失调**（systematic offset），而条件 $V_{GS3} = V_{GS5}$ 可以避免它。

### 结果

$$\left(\frac{W}{L}\right)_{3,4} = \frac{I_{D3}}{I_{D5}}\left(\frac{W}{L}\right)_5 = 119.5 \approx \frac{2(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(0.25\ \mathrm{V})^2} \approx 119.4 \approx 119,$$

即为 $(W/L)_5$ 的一半，取 $L_{eff} = 0.5\ \mu\mathrm{m}$ 时 $W_3 = W_4 \approx 59.7\ \mu\mathrm{m} \approx 60\ \mu\mathrm{m}$。这样就有 $V_{GS3} = V_{GS5} = 0.95$ V。

**常见错误。** 以为“$V_{GS}$ 相等就需要器件相同”，从而让 $M_3$ 与 $M_5$ 相同（$W/L = 239$）。$V_{GS}$ 相等要求的是**电流密度**相等，而 $M_3$ 的电流只有 $M_5$ 的一半。

**常见错误。** 让 $V_{GS3}$ 与 PMOS 管 $M_6$ 匹配，或者对 $M_3$ 使用 PMOS 的迁移率（mobility）。$M_3$ 是 NMOS 管，其栅极电压驱动 NMOS 管 $M_5$，因此参照的是 $V_{GS5}$，并应使用 $\mu_nC_{ox}$。
