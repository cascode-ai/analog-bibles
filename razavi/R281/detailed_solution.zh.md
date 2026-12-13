# 详细步骤 - R281

在固定 $V_{DS}$、温度及模型参数时，漏压因子与 $V_{GS}$ 无关。

### 第 1 步 — 识别漏压因子

当 $V_{DS} \gg V_T$ 时，$\exp(-V_{DS}/V_T)$ 可以忽略（在 $V_{DS} = 4V_T \approx 0.1$ V 时它已经只有 $e^{-4} = 0.018$），因此

$$1 - \exp\!\left(\frac{-V_{DS}}{V_T}\right) \approx 1, \qquad I_D \approx \mu C_d\frac{W}{L}V_T^2\exp\!\left(\frac{V_{GS} - V_{TH}}{V_T}\right).$$

当漏源电压达到数倍热电压时，漏电流接近亚阈值饱和值。

### 第 2 步 — 对 $V_{GS}$ 求导

在固定 $V_{DS}$、温度及模型参数时，漏压因子与 $V_{GS}$ 无关。

$$g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS},T}=\mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}(1-e^{-V_{DS}/V_T})=\frac{I_D}{V_T}.$$

### 第 3 步 — 饱和近似

用饱和条件将完整导数中的括号近似为 1，得到

$$g_m \approx \mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}\qquad (V_{DS}\gg V_T).$$

这与双极晶体管（bipolar transistor）的 $g_m = I_C/V_T$ 形式相同。（实际器件中 $g_m = I_D/(\zeta V_T)$，其中非理想因子 $\zeta > 1$，因为栅极只能部分地控制表面势；这里给出的模型中 $\zeta = 1$。）

### 第 4 步 — 物理解释及与强反型的比较

跨导效率（transconductance efficiency）。 在亚阈值区，

$$\frac{g_m}{I_D} = \frac{1}{V_T} \approx \frac{1}{26\ \mathrm{mV}} = 38.5\ \mathrm{V^{-1}},$$

它与器件尺寸和电流都无关。在强反型平方律模型中，$g_m/I_D=2/(V_{GS}-V_{TH})$。过驱动电压为 0.2 V 时，该比值为 10 V⁻¹。

数值示例。 在 $I_D = 1\ \mu\mathrm{A}$ 时：

$$g_m = \frac{1\ \mu\mathrm{A}}{26\ \mathrm{mV}} = 38.5\ \mu\mathrm{S},$$

而在相同电流下，$V_{GS} - V_{TH} = 0.2$ V 的平方律器件的 $g_m = 2(1\ \mu\mathrm{A})/(0.2\ \mathrm{V}) = 10\ \mu\mathrm{S}$。

与线性区导通电阻（on-resistance）的联系。 在深线性区（$V_{DS} \ll V_T$），同一模型给出 $R_{on} = V_T/I_{D,sat}$，其中 $I_{D,sat}$ 是相同 $V_{GS}$ 下的饱和电流；在数值上，饱和区的 $g_m$ 等于相同 $V_{GS}$ 下深线性区的 $1/R_{on}$。

### 结果

对完整模型求导后，可在饱和区采用以下近似。

$$g_m \approx \mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}\qquad (V_{DS}\gg V_T).$$

**常见错误：** 使用平方律公式 $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$ 或 $g_m = 2I_D/(V_{GS} - V_{TH})$。在亚阈值区，$I_D$–$V_{GS}$ 关系是指数型的，因此 $g_m$ 正比于 $I_D$ 本身，而不是它的平方根。

**常见错误：** 写成 $g_m = I_DV_T$。$g_m$ 的单位必须是 A/V，$I_D/V_T$ 满足这一点；而 $I_DV_T$ 是功率。

**常见错误：** 对固定漏压求跨导时，把漏压因子也对栅电压求导。该因子可保留至最后，$V_T=kT/q$ 为固定温度下的热电压。
