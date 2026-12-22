# 详细步骤 - R664

**思路。** 对恒定电场按比例缩小所控制的每个量（氧化层电场、$C_{ox}$、漏极电流、跨导、电容与延迟、阈值电压、栅控能力），比较其在理想按比例缩小下的缩放因子与 $t_{ox}$ 保持不变时的缩放因子。氧化层变得**更安全**，但器件失去了更薄氧化层所带来的大部分好处。

### 第 1 步 — 参照：理想按比例缩小保持哪些量不变

理想按比例缩小把 $t_{ox}$ 和各电压除以同一个 $\alpha > 1$，因此氧化层电场 $E_{ox} \approx V_{GS}/t_{ox}$ 的变化因子为 $(1/\alpha)/(1/\alpha) = 1$，即保持不变，而

$$C_{ox} = \frac{\epsilon_{ox}}{t_{ox}}$$

增大到 $\alpha$ 倍。而这里 $t_{ox}$ 是唯一不按比例缩小的尺寸。

### 第 2 步 — 氧化层电场：不再需要担心击穿

$$E_{ox} \approx \frac{V_{GS}}{t_{ox}} \;\longrightarrow\; \frac{V_{GS}/\alpha}{t_{ox}} = \frac{E_{ox}}{\alpha}.$$

氧化层电场**减小为原来的 $1/\alpha$**，因此击穿完全不成问题：氧化层只是比所需的更厚而已。代价体现在所有依赖于 $C_{ox}$ 的器件参数上。

### 第 3 步 — 栅氧电容、漏极电流与跨导

$C_{ox} = \epsilon_{ox}/t_{ox}$ 保持**不变**，而不是增大到 $\alpha$ 倍。在长沟道饱和区模型中（迁移率 $\mu$ 视为常数），

$$I_D = \frac{1}{2}\,\mu C_{ox}\,\frac{W}{L}\,(V_{GS} - V_{TH})^2,$$

$W/L$ 不变（$(1/\alpha)/(1/\alpha) = 1$），$(V_{GS} - V_{TH})^2$ 按 $(1/\alpha)^2 = 1/\alpha^2$ 缩放（假设 $V_{TH}$ 仍能降低为原来的 $1/\alpha$；见第 5 步），而 $C_{ox}$ 在理想情况下按 $\alpha$ 缩放，这里却按 $1$ 缩放：

$$\text{理想：} I_D \to \alpha\cdot 1\cdot\frac{1}{\alpha^2}\,I_D = \frac{I_D}{\alpha}, \qquad t_{ox}\text{ 固定：} I_D \to 1\cdot 1\cdot\frac{1}{\alpha^2}\,I_D = \frac{I_D}{\alpha^2}.$$

驱动电流减小为原来的 $1/\alpha^2$，而不是 $1/\alpha$。同样，由 $g_m = \mu C_{ox}(W/L)(V_{GS} - V_{TH})$ 得

$$\text{理想：} g_m \to \alpha\cdot 1\cdot\frac{1}{\alpha}\,g_m = g_m, \qquad t_{ox}\text{ 固定：} g_m \to 1\cdot 1\cdot\frac{1}{\alpha}\,g_m = \frac{g_m}{\alpha}.$$

（在速度饱和区 $I_D \approx W C_{ox}(V_{GS}-V_{TH})v_{\text{sat}}$、$g_m \approx W C_{ox} v_{\text{sat}}$ 下，缩放因子完全相同。）因此 $g_m$ 减小为原来的 $1/\alpha$，而不是保持不变；例如，共栅级的输入阻抗 $1/g_m$ 增大到 $\alpha$ 倍，且如第 6 步所示，本征增益（intrinsic gain）$g_mr_O$ 也会受损。

### 第 4 步 — 电容与速度

**栅电容** $C_G \approx WLC_{ox}$：

$$\text{理想：} \frac{1}{\alpha}\cdot\frac{1}{\alpha}\cdot\alpha = \frac{1}{\alpha}, \qquad t_{ox}\text{ 固定：} \frac{1}{\alpha}\cdot\frac{1}{\alpha}\cdot 1 = \frac{1}{\alpha^2}.$$

**结电容和连线电容**与 $t_{ox}$ 无关。局部互连线电容按 $1/\alpha$ 缩放（各线性尺寸均除以 $\alpha$）。对于反偏源/漏结，在标准理想按比例缩小近似下（$V_R \gg \phi_0$，使结耗尽层宽度按 $\sqrt{(1/\alpha)/\alpha} = 1/\alpha$ 缩放），结面积按 $1/\alpha^2$ 缩放、单位面积结电容按 $\alpha$ 增大，从而 $C_j \propto 1/\alpha$。（即使保留不按比例缩小的内建电势 $\phi_0$，使 $C_j$ 缩小略快并趋近 $1/\alpha^{3/2}$，由于 $C_j$ 仍不含 $C_{ox}$，固定 $t_{ox}$ 相对于理想按比例缩小仍会带来同样的 $\alpha$ 倍延迟代价。）

**延迟** $\tau \approx CV_{DD}/I_D$（对连线及标准近似下的结电容取 $C_{\text{par}} \propto 1/\alpha$）：

| 节点负载以何为主 | 理想按比例缩小 | $t_{ox}$ 固定 |
|---|---|---|
| 栅电容 | $\dfrac{(1/\alpha)(1/\alpha)}{1/\alpha} = \dfrac{1}{\alpha}$ | $\dfrac{(1/\alpha^2)(1/\alpha)}{1/\alpha^2} = \dfrac{1}{\alpha}$ |
| 结电容/连线电容 | $\dfrac{(1/\alpha)(1/\alpha)}{1/\alpha} = \dfrac{1}{\alpha}$ | $\dfrac{(1/\alpha)(1/\alpha)}{1/\alpha^2} = 1$ |

以栅电容为负载的节点仍能加快 $\alpha$ 倍（$C_{ox}$ 在 $C_G$ 与 $I_D$ 之间消去），但以结电容和互连线为负载的节点**不再变快**（比理想按比例缩小时慢 $\alpha$ 倍）：电流减小为原来的 $1/\alpha^2$，而它们的电容只减小为原来的 $1/\alpha$。由于寄生电容在实际负载中占很大比例，按比例缩小在速度上的好处大部分都丧失了。

### 第 5 步 — 阈值电压与体效应

$$V_{TH} = \phi_{MS} + 2\phi_F + \frac{Q_{dep}}{C_{ox}}, \qquad Q_{dep} = \sqrt{4q\epsilon_{si}|\phi_F|N_{sub}}.$$

- 当 $N_{sub} \to \alpha N_{sub}$ 且 $|\phi_F| = (kT/q)\ln(N_{sub}/n_i)$ 只按对数变化时，$Q_{dep}$ 约增大到 $\sqrt{\alpha}$ 倍，同时对应的沟道耗尽层厚度
  $$W_{dep} = \frac{Q_{dep}}{qN_{sub}} = \sqrt{\frac{4\epsilon_{si}|\phi_F|}{qN_{sub}}}$$
  约减小为原来的 $1/\sqrt{\alpha}$（即 $W_{dep}$ 约按 $1/\sqrt{\alpha}$ 缩放，而非 $1/\alpha$）。
- 理想按比例缩小：$Q_{dep}/C_{ox} \to \sqrt{\alpha}/\alpha = 1/\sqrt{\alpha}$，因此该项减小。
- $t_{ox}$ 固定：$Q_{dep}/C_{ox} \to \sqrt{\alpha}/1 = \sqrt{\alpha}$，因此该项**增大**。

更高的衬底掺杂现在会把 $V_{TH}$ 推**高**；要使 $V_{TH}$ 按 $1/\alpha$ 缩小，需要另外进行阈值调整注入（threshold-adjust implant）（否则 $V_{GS} - V_{TH}$ 的降幅会超过 $\alpha$ 倍，使 $I_D$ 和 $g_m$ 比第 3 步下降得更严重）。体效应系数

$$\gamma = \frac{\sqrt{2q\epsilon_{si}N_{sub}}}{C_{ox}}$$

增大到 $\sqrt{\alpha}$ 倍（而不是减小为原来的 $1/\sqrt{\alpha}$）：衬底与栅极的竞争更加激烈。

### 第 6 步 — 栅控能力减弱：亚阈值斜率与短沟道效应

**亚阈值斜率。** 斜率因子为 $\zeta = 1 + C_d/C_{ox}$，每十倍电流对应的亚阈值摆幅为 $S = (\ln 10)\,\zeta kT/q \approx 2.3\,\zeta kT/q$。由第 5 步可知沟道耗尽层厚度 $W_{dep}$ 约按 $1/\sqrt{\alpha}$ 缩放，因此 $C_d = \epsilon_{si}/W_{dep}$ 约增大到 $\sqrt{\alpha}$ 倍，而 $C_{ox}$ 不变：

$$\text{理想：} \frac{C_d}{C_{ox}} \to \frac{\sqrt{\alpha}}{\alpha}\,\frac{C_d}{C_{ox}} = \frac{1}{\sqrt{\alpha}}\,\frac{C_d}{C_{ox}}, \qquad t_{ox}\text{ 固定：} \frac{C_d}{C_{ox}} \to \frac{\sqrt{\alpha}}{1}\,\frac{C_d}{C_{ox}} = \sqrt{\alpha}\,\frac{C_d}{C_{ox}}.$$

由此 $C_d/C_{ox}$ 约增大到 $\sqrt{\alpha}$ 倍（比理想按比例缩小时恶化 $\alpha$ 倍），$S$ 变差；若仍通过阈值调整将 $V_{TH}$ 降低为原来的 $1/\alpha$，则 $V_{GS} = 0$ 时的关态漏电流会比理想按比例缩小时增长得更剧烈。

**短沟道效应。** $L$ 缩小为原来的 $1/\alpha$，但栅极到沟道的距离仍为 $t_{ox}$（$L/t_{ox}$ 减小为原来的 $1/\alpha$，而不是保持不变），因此漏极电场相对而言深入沟道更远。利用体硅 MOSFET 静电特征长度（scale length）$\lambda \approx \sqrt{(\epsilon_{si}/\epsilon_{ox})\,t_{ox}W_{dep}}$（短沟道效应大致按 $e^{-L/2\lambda}$ 增长）以及第 5 步的 $W_{dep}$ 约按 $1/\sqrt{\alpha}$ 缩放：

$$\text{理想：} \lambda \to \sqrt{\frac{1}{\alpha}\cdot\frac{1}{\sqrt{\alpha}}}\,\lambda = \frac{\lambda}{\alpha^{3/4}} \;\Longrightarrow\; \frac{L}{\lambda} \to \frac{1}{\alpha^{1/4}}\,\frac{L}{\lambda},$$

$$t_{ox}\text{ 固定：} \lambda \to \sqrt{1\cdot\frac{1}{\sqrt{\alpha}}}\,\lambda = \frac{\lambda}{\alpha^{1/4}} \;\Longrightarrow\; \frac{L}{\lambda} \to \frac{1}{\alpha^{3/4}}\,\frac{L}{\lambda}.$$

（即使采用理想化的 Dennard 耗尽近似 $W_{dep} \propto 1/\alpha$，或按结深特征长度 $\sqrt{(\epsilon_{si}/\epsilon_{ox})\,t_{ox}x_j}$ 且 $x_j \propto 1/\alpha$ 估算，$L/\lambda$ 在理想按比例缩小下为 $1$，在 $t_{ox}$ 固定时为 $1/\sqrt{\alpha}$。）无论采用哪种近似，固定 $t_{ox}$ 都会使 $L/\lambda$ 相对于理想按比例缩小再减小 $\sqrt{\alpha}$ 倍，因此阈值滚降、漏致势垒降低（DIBL）和穿通都会显著加剧，本征增益 $g_mr_O$（以及给定偏置电流下的输出电阻）也随之恶化。

### 第 7 步 — 汇总表

| 物理量 | 理想按比例缩小 | $t_{ox}$ 不缩小 |
|---|---|---|
| 氧化层电场 $E_{ox} \approx V_{GS}/t_{ox}$ | $1$ | $1/\alpha$（更安全） |
| $C_{ox}$ | $\alpha$ | $1$ |
| $I_D$（假设 $V_{TH} \to V_{TH}/\alpha$） | $1/\alpha$ | $1/\alpha^2$ |
| $g_m$（假设 $V_{TH} \to V_{TH}/\alpha$） | $1$ | $1/\alpha$ |
| 栅电容 $C_G$ | $1/\alpha$ | $1/\alpha^2$ |
| 延迟（以栅电容为负载的节点） | $1/\alpha$ | $1/\alpha$ |
| 延迟（以结电容/连线为负载的节点，$C \propto 1/\alpha$） | $1/\alpha$ | $1$（慢 $\alpha$ 倍） |
| $V_{TH}$ 中的 $Q_{dep}/C_{ox}$ 项（$\phi_F \approx \text{常数}$） | $\approx 1/\sqrt{\alpha}$ | $\approx \sqrt{\alpha}$ |
| 体效应系数 $\gamma$ | $1/\sqrt{\alpha}$ | $\sqrt{\alpha}$ |
| 亚阈值电容比 $C_d/C_{ox}$（$\phi_F \approx \text{常数}$） | $\approx 1/\sqrt{\alpha}$ | $\approx \sqrt{\alpha}$（恶化 $\alpha$ 倍） |
| 栅极相对于漏极的控制能力（$L/\lambda$，沟道 $W_{dep} \sim \alpha^{-1/2}$） | $\approx \alpha^{-1/4}$ | $\approx \alpha^{-3/4}$（恶化 $\sqrt{\alpha}$ 倍） |

### 结果

保持 $t_{ox}$ 不变会使氧化层电场减小为原来的 $1/\alpha$，因此击穿不成问题。但 $C_{ox}$ 不再增大，器件失去了按比例缩小的好处：

- 驱动电流约减小为原来的 $1/\alpha^2$（而不是 $1/\alpha$），$g_m$ 约减小为原来的 $1/\alpha$（而不是保持不变），因此以结电容和连线电容为主的节点不再变快；
- $V_{TH}$ 中的耗尽项 $Q_{dep}/C_{ox}$ 和体效应系数 $\gamma$ 增大到 $\sqrt{\alpha}$ 倍，而不是减小，因此 $V_{TH}$ 需要另行调整；
- 栅控能力减弱：$C_d/C_{ox}$ 增大使亚阈值斜率变差，短沟道效应（$V_{TH}$ 滚降、DIBL、穿通、$g_mr_O$ 降低）加剧，因为相对于短得多的沟道，栅极现在离得较远。

这就是 $t_{ox}$ 必须与 $L$ 一起按比例缩小的原因，也是为什么限制氧化层能做多薄的是氧化层击穿（而不是方便与否）。

**常见错误。** 声称氧化层会击穿，或其电场会增大。厚度保持不变而电压除以 $\alpha$，因此电场是**减小**的。

**常见错误。** 只笼统地说“得不到电流的按比例缩小”，而不指出方向。由于 $C_{ox}$ 不增大，$I_D$ 和 $g_m$ 都比理想按比例缩小时**小** $\alpha$ 倍。

**常见错误。** 忘记考虑阈值电压和短沟道行为。更高的掺杂本应由更大的 $C_{ox}$ 来平衡；没有了这一点，耗尽电荷便主导了 $V_{TH}$ 和 $\gamma$，漏极对沟道的影响也会增强。
