# 详细步骤 - R530

**思路。** 在双极点环路中，45° 的相位裕度意味着 $|\beta H|$ 恰好在次极点处穿越单位增益。$C_L$ 加倍会使该极点减半，因此增益交点必须下移到新的极点处：主极点必须减半，采用密勒补偿时，这意味着把 $C_C$ 加倍。

### 第 1 步 — 原来的设计条件

主极点远低于增益交点（gain crossover）时，

$$|\beta H(j\omega)| \approx \frac{\omega_T}{\omega\sqrt{1 + (\omega/\omega_{p2})^2}},\qquad \angle\beta H(j\omega) \approx -90^\circ - \tan^{-1}\frac{\omega}{\omega_{p2}},$$

其中 $\omega_T = \beta A_0\omega_{p1}$ 是环路增益带宽积（按 $-20\ \text{dB/dec}$ 外推的渐近单位增益频率）。当实际增益交点位于 $\omega_c = \omega_{p2}$ 时，相位裕度为 45°（$\tan^{-1}1 = 45^\circ$），该处的幅值条件给出

$$\frac{\omega_T}{\omega_{p2}\sqrt{2}} = 1 \quad\Longrightarrow\quad \omega_T = \sqrt{2}\,\omega_{p2},\qquad\text{即}\qquad \omega_{p1} = \frac{\sqrt{2}\,\omega_{p2}}{\beta A_0}.$$

所需的主极点与输出极点成正比。（在波特图折线渐近线约定 $\omega_T \approx \omega_{p2}$ 下，同样满足 $\omega_{p1} \propto \omega_{p2}$。）

### 第 2 步 — $C_L$ 加倍的影响

密勒补偿下的输出极点为

$$\omega_{p2} \approx \frac{g_{m2}C_C}{C_EC_C + C_EC_L + C_CC_L} = \frac{g_{m2}}{C_L + C_E + C_EC_L/C_C} \approx \frac{g_{m2}}{C_L}\qquad(C_C,\,C_L \gg C_E),$$

其中 $C_E$ 是第一级输出端的电容。（若采用非密勒补偿的两级运放且第二级输出电阻为 $R_L$，则输出极点直接为 $\omega_{p2} = 1/(R_L C_L)$。）$C_L$ 加倍后，

$$\omega'_{p2} \approx \frac{g_{m2}}{2C_L} = \frac{\omega_{p2}}{2}.$$

主极点以及 $\omega_T$ 都不变，因此增益交点现在位于新的输出极点**之上**。将 $\omega_T = \sqrt{2}\,\omega_{p2}$ 代入 $\omega_T/\bigl[\omega'_c\sqrt{1+(2\omega'_c/\omega_{p2})^2}\bigr] = 1$，解得 $\omega'_c = \omega_{p2}\sqrt{(\sqrt{33}-1)/8} \approx 0.77\,\omega_{p2}$，相位裕度随之下降到 $90^\circ - \tan^{-1}(2\times 0.770) \approx 33^\circ$。

### 第 3 步 — 主极点所需的变化

对新的极点应用第 1 步的条件：

$$\omega'_T = \sqrt{2}\,\omega'_{p2} = \sqrt{2}\,\frac{\omega_{p2}}{2} = \frac{\omega_T}{2}
\quad\Longrightarrow\quad
\omega'_{p1} = \frac{\omega'_T}{\beta A_0} = \frac{\omega_{p1}}{2}.$$

**主极点（以及随之的环路增益带宽积 $\omega_T$ 和增益交点 $\omega_c$）必须降低 2 倍。** 验算：

$$\beta H'(s) = \frac{\beta A_0}{\left(1 + \dfrac{2s}{\omega_{p1}}\right)\left(1 + \dfrac{2s}{\omega_{p2}}\right)} = \beta H(2s),$$

即原环路增益在频率上向下平移了一个倍频程，因此相位裕度再次恰好为 45°，此时位于 $\omega'_c = \omega_{p2}/2$。

### 第 4 步 — 用密勒补偿实现

由 $\omega_{p1} \approx 1/(R_1\,g_{m2}R_L\,C_C)$ 和 $A_0 = g_{m1}R_1\,g_{m2}R_L$（$R_1$、$R_L$ 为各级的输出电阻），运放的增益带宽积为 $A_0\omega_{p1} = g_{m1}/C_C$，因此 $\omega_T = \beta g_{m1}/C_C$。$\omega_{p1}$ 和 $\omega_T$ 都按 $1/C_C$ 变化，因此

$$\boxed{C'_C = 2\,C_C}$$

即可按要求使它们减半。（若改为在第一级输出端采用对地并联主极点补偿，将该节点电容加倍同样使 $\omega_{p1}$ 减半。）密勒补偿下的伴随效应：
- 一旦 $C_C \gg C_E$，输出极点 $\omega_{p2} \approx g_{m2}/(C_L + C_E + C_EC_L/C_C)$ 几乎与 $C_C$ 无关（更大的 $C_C$ 甚至会减小 $C_EC_L/C_C$ 项，使 $\omega_{p2}$ 略微升高）。
- 右半平面零点（right-half-plane zero）$g_{m2}/C_C$ 也像输出极点一样减半，因此它与极点的相对位置不变（在 $C_E \ll C_C, C_L$ 时，完整传递函数近似满足 $H'(s) \approx H(2s)$）。
- 若使用串联调零电阻 $R_z$，零点位于 $s_z = -1/[C_C(R_z - 1/g_{m2})]$。当 $R_z = 1/g_{m2}$ 以消除右半平面零点时，$C_C$ 加倍后该零点仍保持在无穷远处；当 $R_z > 1/g_{m2}$ 时，左半平面零点频率 $\omega_z = 1/[C_C(R_z - 1/g_{m2})]$ 同样随 $\omega_{p2}$ 减半，在一阶近似下保持与各极点的相对位置不变（仅在 $C_E$ 不可忽略时可能需要微调）。

### 第 5 步 — 代价与另一种方案

| | 修改前 | $C_L$ 加倍，不作修改 | $C_L$ 和 $C_C$ 都加倍 |
|---|---|---|---|
| 输出极点 | $\omega_{p2}$ | $\omega_{p2}/2$ | $\omega_{p2}/2$ |
| 主极点 | $\omega_{p1}$ | $\omega_{p1}$ | $\omega_{p1}/2$ |
| 增益交点 | $\omega_{p2}$ | $0.77\,\omega_{p2}$ | $\omega_{p2}/2$ |
| 相位裕度 | 45° | ≈ 33° | 45° |

- **速度：** 环路的增益交点以及闭环带宽都减半；建立时间变为原来的两倍。
- **压摆率（slew rate）：** 约为 $I_{SS}/C_C$（若受输出级限制则为 $(I_{D,\text{out}} - I_{SS})/C_L$），在 $C_C$ 与 $C_L$ 均加倍时同样减半。
- **另一种方案（不属于补偿的修改）：** 把输出级的 $g_{m2}$ 加倍来恢复 $\omega_{p2}$。这样可以保持带宽，但要付出功耗，并且改变了运放本身。

### 结果

将主极点降低 2 倍（即减半），这会使环路的增益带宽积与增益交点减半，从而使 $|\beta H|$ 重新恰好在新的输出极点 $\omega_{p2}/2$ 处达到单位增益。采用密勒补偿时（$\omega_{p1} \propto 1/C_C$，$\omega_T = \beta g_{m1}/C_C$），这意味着**把 $C_C$ 加倍**。新的环路增益就是旧的环路增益在频率上按 2 倍缩小的结果，因此相位裕度再次为 45°。右半平面零点（或调零电阻产生的零点）随之同比例变化。代价是闭环带宽减半，压摆率也减半。

**常见错误。** 为了“加快速度”而减小 $C_C$（提高主极点）。这会把增益交点推得更高，远在已降低的输出极点之上，使相位裕度更差。

**常见错误。** 认为“环路仍然稳定”而不修改补偿。环路确实稳定，但其相位裕度已降到约 33°，而要求是 45°。

**常见错误。** 只说“增大 $C_C$”而不给出倍数。45° 条件 $\omega_T = \sqrt{2}\,\omega_{p2}$ 使 $\omega_T$ 与 $\omega_{p2}$ 成线性关系，因此 $\omega_{p2}$ 减半就要求 $\omega_T$ 恰好减半，即 $C_C$ 加倍。
