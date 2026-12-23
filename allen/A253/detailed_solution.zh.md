# 详细步骤 - A253

追踪 [图 1] 两级运放中 M6 栅极信号到达输出端的两条小信号路径，推导传递函数与零点位置，分析其对幅频与相频特性的影响，然后比较该零点相对 $\mathrm{GB}$ 的位置在 CMOS 与 BJT 运放中的差异。

### 第 1 步 — 小信号双路径模型与右半平面零点推导

在 [图 1] 中，M1–M2 构成带 PMOS 电流镜负载 M3–M4 的 NMOS 差分输入对（$v_{\text{in}} = v_+ - v_-$，其中 $v_+$ 接 M2 栅极、$v_-$ 接 M1 栅极），PMOS 管 M6 与 NMOS 电流源负载 M7 构成反相第二级。设：

- $v_1$ 为第一级输出端（M6 栅极）的小信号电压，该节点总电阻为 $R_1 = r_{ds2} \parallel r_{ds4}$，总对地电容为 $C_1$；
- $v_{\text{out}}$ 为输出端小信号电压，该节点总电阻为 $R_2 = r_{ds6} \parallel r_{ds7}$，总对地电容为 $C_2$；
- $C_c$ 为接在节点 1（$v_1$）与输出端（$v_{\text{out}}$）之间的密勒补偿电容。

先将输出端交流短路（$v_{\text{out}} = 0$），观察从 $v_1$ 流入输出节点的两条并联电流路径：

- **经 PMOS 管 M6 的反相通路**：M6 源极接 $V_{DD}$（交流地），故 $v_{sg6} = -v_1$。当 $v_1$ 升高时，$v_{SG6}$ 减小，M6 向输出端提供的电流减小（使电流吸收负载 M7 将输出拉低），相当于向输出节点注入小信号电流 $-g_{m6}v_1$。
- **经 $C_c$ 的同相前馈通路**：$C_c$ 将 $v_1$ 直接耦合至短路输出端，向输出节点注入电流 $+sC_c v_1$。

总短路输出电流为

$$
i_{\text{out,sc}} = (sC_c - g_{m6})\,v_1 = -g_{m6}\!\left(1 - \frac{sC_c}{g_{m6}}\right)v_1.
$$

在输出节点计入有限输出阻抗并列写 KCL，得第二级传递函数：

$$
\frac{v_{\text{out}}}{v_1} = \frac{(sC_c - g_{m6})R_2}{1 + sR_2(C_2 + C_c)} = -\frac{g_{m6}R_2\!\left(1 - s/z_1\right)}{1 + sR_2(C_2 + C_c)}, \qquad z_1 = +\frac{g_{m6}}{C_c}.
$$

再结合第一级（对 $v_{\text{in}} = v_+ - v_-$，正向 $v_{\text{in}}$ 向节点 1 注入电流 $-g_{m1}v_{\text{in}}$；注意 M3 漏极处的镜像电容 $C_3$ 仅产生位于左半平面的镜像极零点偶极子 $p_3 = -g_{m3}/C_3$、$z_3 = -2g_{m3}/C_3$，不会产生右半平面零点），联立节点 1 与输出节点的 KCL 可得整机传递函数：

$$
\frac{v_{\text{out}}(s)}{v_{\text{in}}(s)} = \frac{g_{m1}R_1 g_{m6}R_2\!\left(1 - \dfrac{sC_c}{g_{m6}}\right)}{1 + s\!\left[C_1 R_1 + C_2 R_2 + C_c(R_1 + R_2 + g_{m6}R_1 R_2)\right] + s^2 R_1 R_2(C_1 C_2 + C_1 C_c + C_2 C_c)}.
$$

从物理上看，为什么该零点位于**右半平面**（$s = +\sigma > 0$）？若施加增长指数激励 $v_1(t) = V_1 e^{+\sigma t}$，则电容前馈电流 $+C_c\,\mathrm{d}v_1/\mathrm{d}t = +\sigma C_c v_1$ 为正，与反相晶体管电流 $-g_{m6}v_1$ 方向相反；当 $\sigma = +g_{m6}/C_c$ 时两股电流完全抵消（$i_{\text{out}} = 0$），因此零点落在正实轴 $s = z_1 = +g_{m6}/C_c$ 处。

### 第 2 步 — 对幅值、相位与稳定性的影响

将零点因子代入虚轴（$s = j\omega$）：

$$
1 - \frac{j\omega}{z_1} = \sqrt{1 + \left(\frac{\omega}{z_1}\right)^2}\,\angle\!\left(-\tan^{-1}\frac{\omega}{z_1}\right).
$$

从正弦稳态相量来看，相对于 $v_1$，反相晶体管电流 $-g_{m6}v_1$ 的相位为 $-180^\circ$，而前馈电容电流 $+j\omega C_c v_1$ 的相位为 $+90^\circ \equiv -270^\circ$，**滞后**于 M6 反相通路 $90^\circ$。

- 低于 $z_1$（$\omega \ll z_1$）时，晶体管通路占主导，第二级正常反相放大。
- 高于 $z_1$（$\omega \gg z_1$）时，电容通路占主导并绕过 M6 直接馈通，使第二级增益 $v_{\text{out}}/v_1$ 趋平至电容分压比 $C_c/(C_2 + C_c)$。
- 对两级运放整体响应（两个极点 $p_1, p_2$ 与一个零点 $z_1$）而言，因子 $1 - j\omega/z_1$ 像左半平面零点一样给幅频斜率增加 $+20\text{ dB/decade}$——当 $z_1 > |p_2|$ 时使滚降斜率由 $-40$ 减缓为 $-20\text{ dB/decade}$，当 $z_1 < |p_2|$ 时则在 $z_1$ 与 $|p_2|$ 之间将 $-20\text{ dB/decade}$ 拉平至 $0\text{ dB/decade}$——从而把单位增益交越频率推向更高处；与此同时，它又像左半平面极点一样引入额外相位滞后 $-\tan^{-1}(\omega/z_1)$（在 $\omega = z_1$ 处为 $-45^\circ$，$\omega \gg z_1$ 时趋近 $-90^\circ$）。幅值抬升与相位滞后两方面都会削弱相位裕度。

### 第 3 步 — 为什么右半平面零点在 CMOS 运放中的影响比在 BJT 运放中更强

在极点充分分离的标准近似下（$|p_1| \ll |p_2|$ 且 $g_{m6}R_1 R_2 C_c \gg C_1 R_1, C_2 R_2, C_c(R_1 + R_2)$），主极点、增益带宽积、输出极点和右半平面零点分别为

$$
|p_1| \approx \frac{1}{g_{m6}R_1 R_2 C_c}, \qquad \mathrm{GB} = A_0 |p_1| \approx \frac{g_{m1}}{C_c}, \qquad |p_2| \approx \frac{g_{m6}C_c}{C_1 C_2 + C_1 C_c + C_2 C_c} \approx \frac{g_{m6}}{C_2}, \qquad z_1 = \frac{g_{m6}}{C_c},
$$

其中 $|p_2|$ 的最后一个近似假定 $C_1 \ll C_c, C_2$。由此可得零点相对于 $\mathrm{GB}$ 与 $|p_2|$ 的位置：

$$
\frac{z_1}{\mathrm{GB}} = \frac{g_{m6}}{g_{m1}}, \qquad \frac{z_1}{|p_2|} \approx \frac{C_2}{C_c}.
$$

强反型 MOSFET 的跨导为 $g_m = 2I_D/V_{ov} = \sqrt{2\mu C_{ox}(W/L)I_D}$，其中 $V_{ov}$ 通常为 $0.2\text{--}0.5\text{ V}$（$g_m/I_D \approx 4\text{--}10\text{ V}^{-1}$）；而 BJT 的跨导为 $g_m = I_C/V_T$，室温下 $V_T \approx 26\text{ mV}$（$g_m/I_C \approx 38.5\text{ V}^{-1}$），相同偏置电流下约为 MOSFET 的 $5\text{--}10$ 倍。

需要特别指出：由于 $z_1/\mathrm{GB} = g_{m6}/g_{m1}$ 是同一工艺下两级跨导之比，若两级仅按相同电流比工作且无退化，单纯将 $g_m/I$ 同比例缩小会在比值中抵消。CMOS 运放中右半平面零点显著更靠近 $\mathrm{GB}$，根源在于 MOSFET 与 BJT 的跨导物理特性对 $g_{m6}/g_{m1}$ 及电路偏置设计的约束：

1. **线性与平方根电流缩放关系及面积/寄生电容限制**：对同拓扑 BJT 运放，
   $$
   \left(\frac{z_1}{\mathrm{GB}}\right)_{\text{BJT}} = \frac{I_{C6}/V_T}{I_{C1}/V_T} = \frac{I_{C6}}{I_{C1}},
   $$
   提高第二级电流即可线性增大 $g_{m6}/g_{m1}$，且不带来器件面积代价。而对 [图 1] 的 CMOS 结构，
   $$
   \left(\frac{z_1}{\mathrm{GB}}\right)_{\text{CMOS}} = \frac{I_{D6}}{I_{D1}}\,\frac{V_{ov1}}{V_{ov6}} = \sqrt{\frac{\mu_p (W/L)_6 I_{D6}}{\mu_n (W/L)_1 I_{D1}}}.
   $$
   固定尺寸时，提高 $I_{D6}/I_{D1}$ 仅使 $g_{m6}/g_{m1}$ 按 $\sqrt{I_{D6}/I_{D1}}$ 增长，且 PMOS 管 M6 还受迁移率更低（$\mu_p < \mu_n$）的制约；若试图在高 $I_{D6}$ 下维持较小 $V_{ov6}$，就必须把 M6 做得很宽，由此引入的大寄生电容（$C_{gs6}$ 计入 $C_1$，$C_{db6}$ 计入 $C_2$）会拉低 $|p_2|$，而输入对 M1–M2 为降低噪声和失调往往已做得较宽（$V_{ov1}$ 较小）。
2. **给定 $\mathrm{GB}$ 与 $C_c$ 下的第一级 $G_{m1}$ 与第二级 $g_{m6}$ 设计差异**：由于 BJT 的 $g_m/I_C$ 极高，要在合理片上 $C_c$ 下实现目标 $\mathrm{GB} = G_{m1}/C_c$（同时降低输入基极偏置电流 $I_B = I_{C1}/\beta$ 并满足压摆率要求），BJT 运放通常将输入级偏置在很小的 $I_{C1}$（常约 $10\,\mu\text{A}$，且常配以发射极负反馈或复合输入级以降低有效 $G_{m1}$），而第二级则工作在远高于第一级的 $I_{C6}$（数百 $\mu\text{A}$）并拥有完整的 $g_{m6} = I_{C6}/V_T$。因此 $z_1/\mathrm{GB} = g_{m6}/G_{m1}$ 通常高达数十倍至约 $100$ 倍（例如典型 $\mu\text{A}741$ 类双极运放中 $G_{m1} \approx 0.19\text{ mS}$、$g_{m2} \approx 21\text{ mS}$、$C_c = 30\text{ pF}$，得 $\mathrm{GB} \approx 1\text{ MHz}$ 而 $z_1 \approx 110\text{ MHz} \approx 110\,\mathrm{GB}$，在 $\mathrm{GB}$ 处仅引入约 $0.5^\circ$ 的相位滞后，几乎可忽略）。
3. **CMOS 中的后果**：在相近的 $C_c$ 与第二级电流下，MOSFET 较小的 $g_{m6}$ 直接降低了 $z_1 = g_{m6}/C_c$；加之实际可用的 $g_{m6}/g_{m1}$ 往往不大（通常为 $2\text{--}10$，例如 $g_{m1} = 100\,\mu\text{S}$、$g_{m6} = 400\,\mu\text{S}$、$C_c = 3\text{ pF}$ 时，$\mathrm{GB} \approx 5.3\text{ MHz}$ 而 $z_1 \approx 21\text{ MHz} = 4\,\mathrm{GB}$，在 $\mathrm{GB}$ 处引入约 $14^\circ$ 的相位滞后），右半平面零点落在 $\mathrm{GB}$ 与 $|p_2|$ 附近，计算相位裕度时必须计入，或通过串联调零电阻 $R_z$、在补偿路径中加入单向缓冲器将其消除。
