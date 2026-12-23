# 详细步骤 - A256

先分析密勒补偿两级 CMOS 运放各小信号极零点对负载电容 $C_L$ 的依赖关系：输出极点与 $C_L$ 成反比，而调零电阻零点、增益带宽积 $GB$ 以及位于 $-3\,GB$ 的固定极点均与 $C_L$ 无关；随后在 $\omega = GB$ 处计算环路增益的相位裕度。

### 第 1 步 — $C_L$ 对各小信号参数的影响

在带串联调零电阻 $R_z$ 与补偿电容 $C_c$ 的密勒补偿两级 CMOS 运放标准小信号模型中（$g_{mI}$、$g_{mII}$ 分别为第一级与第二级跨导，$C_I$ 为第一级输出端电容，$C_{II}$ 为第二级输出端总电容）：

- **输出极点 $p_2$：** 忽略由 $R_z$ 引入的高频附加极点（$p_{R_z} \approx -1/(R_z C_I)$）对应于 $C_I \ll C_c, C_{II}$，在此条件下第二（输出）极点为
$$
p_2 \approx -\frac{g_{mII}}{C_{II}}.
$$
由于负载电容主导输出端电容（$C_{II} \approx C_L$），$C_L$ 增大为原来的 $4$ 倍会使 $|p_2|$ 减小为原来的 $1/4$：
$$
|p_2| = \frac{2\,GB}{4} = 0.5\,GB \quad\Longrightarrow\quad p_2 = -0.5\,GB.
$$
- **补偿后的左半平面零点 $z_1$：** 由传递函数分子 $1 + s C_c(R_z - 1/g_{mII})$ 可得零点为
$$
z_1 = -\frac{1}{C_c\left(R_z - 1/g_{mII}\right)}.
$$
因为 $z_1$ 仅取决于 $C_c$、$R_z$ 和 $g_{mII}$（不含 $C_L$），一旦固定 $R_z$ 将原右半平面零点（$+g_{mII}/C_c = +20\,GB$）移至 $-2\,GB$ 以抵消原 $p_2$，该零点就保持不变：
$$
z_1 = -2\,GB.
$$
- **增益带宽积与第三个极点：** $GB = g_{mI}/C_c$ 与 $C_L$ 无关，保持不变；位于 $p_3 = -3\,GB$ 的极点也视为固定不变。

因此极零点对消关系被破坏：输出极点下移至 $p_2 = -0.5\,GB$，明显低于固定在 $z_1 = -2\,GB$ 的左半平面零点。

### 第 2 步 — 在 $\omega = GB$ 处计算相位裕度

在单位反馈（$F = 1$）与大直流开环增益 $A_0$ 条件下，环路增益为 $T(s) = A_v(s)$，主极点满足 $|p_1| = GB/A_0 \ll GB$：
$$
T(j\omega) \approx \frac{A_0\,(1 + j\omega/|z_1|)}{(1 + j\omega/|p_1|)(1 + j\omega/|p_2|)(1 + j\omega/|p_3|)}.
$$
每个左半平面极点产生相位滞后 $-\arctan(\omega/|p_i|)$，左半平面零点产生相位超前 $+\arctan(\omega/|z_1|)$。在 $\omega = GB$ 处：

- 主极点 $p_1$：滞后 $\arctan(GB/|p_1|) = \arctan A_0 \approx 90^\circ$；
- 输出极点 $p_2 = -0.5\,GB$：滞后 $\arctan[GB/(0.5\,GB)] = \arctan(2) \approx 63.43^\circ$；
- 左半平面零点 $z_1 = -2\,GB$：超前 $\arctan[GB/(2\,GB)] = \arctan(0.5) \approx 26.57^\circ$；
- 固定极点 $p_3 = -3\,GB$：滞后 $\arctan[GB/(3\,GB)] = \arctan(1/3) \approx 18.43^\circ$。

由 $\Phi_M = 180^\circ + \angle T(j\omega)\big|_{\omega=GB}$ 并使用未舍入的中间值计算，得
$$
\Phi_M = 180^\circ - 90^\circ - \arctan\frac{GB}{0.5\,GB} + \arctan\frac{GB}{2\,GB} - \arctan\frac{GB}{3\,GB}
= 90^\circ - 63.43^\circ + 26.57^\circ - 18.43^\circ \approx 34.7^\circ .
$$

### 第 3 步 — 物理解释与实际交越频率核验

在 $C_L$ 增大之前，$z_1 = -2\,GB$ 与 $p_2 = -2\,GB$ 相互对消，仅剩主极点和 $-3\,GB$ 极点，此时相位裕度为 $180^\circ - 90^\circ - \arctan(1/3) \approx 71.6^\circ$。当 $C_L$ 增大为原来的 $4$ 倍后，$\omega = GB$ 处的相位裕度从 $71.6^\circ$ 降至 $34.7^\circ$，原因是固定调零电阻所产生的零点跟随 $C_c$ 而非 $C_L$。

由于此时 $|p_2| = 0.5\,GB$ 已低于 $GB$，环路增益幅值实际上在低于 $GB$ 处就已穿过单位增益。求解
$$
|T(j\omega_u)| \approx \frac{GB}{\omega_u}\cdot\frac{\sqrt{1 + \left(\frac{\omega_u}{2\,GB}\right)^2}}{\sqrt{1 + \left(\frac{\omega_u}{0.5\,GB}\right)^2}\sqrt{1 + \left(\frac{\omega_u}{3\,GB}\right)^2}} = 1
$$
可得实际单位增益频率 $\omega_u \approx 0.635\,GB \approx 0.64\,GB$，对应相位裕度为 $\Phi_M(\omega_u) \approx 43.9^\circ \approx 44^\circ$。按照题干“在 $\omega = GB$ 处计算相位”的约定，最终答案为 $\Phi_M \approx 34.7^\circ$。
