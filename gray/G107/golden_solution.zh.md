$|V_{OS}| \approx 6$ mV（所有项都线性化时 ≈ $0.233V_T = 6.07$ mV $\approx 6.1$ mV；若 $\beta$ 项保留为 $\ln(1+2/\beta_F)$，则为 $5.85$ mV；若每一项都保留为精确对数 $V_T\ln[1.05(1+1.95/15)/0.95]$，则为 $5.78$ mV，其中 $Q_4$ 的基极电流为 $I_{C4}/\beta_F$，$I_{C4} = 0.95I_{C3}$）。按图 1 极性，最坏情况输入失调电压 $V_{OS} = V_{BE1} - V_{BE2} > 0$。

- 输出位于 $V_{SUP} - |V_{BE(\text{on})}|$ 时，四只晶体管均工作在正向放大区，且 $V_{CE3} = V_{CE4}$、$V_{CE1} = V_{CE2}$，厄利效应在两对管中均相互抵消。pnp 电流镜中的 KVL 给出 $I_{C4} = I_{C3}(I_{S4}/I_{S3})$；在 $Q_3$ 集电极处列 KCL（忽略 npn 基极电流及输出直流负载电流）给出 $I_{C1} = I_{C3} + (I_{C3} + I_{C4})/\beta_F = I_{C3}[1 + (1 + I_{S4}/I_{S3})/\beta_F] \approx I_{C3}(1 + 2/\beta_F)$，且 $I_{C2} = I_{C4}$。$100\ \mu\mathrm{A}$ 尾电流在比值 $I_{C1}/I_{C2}$ 中消去。
- $V_{OS} = V_{BE1} - V_{BE2} = V_T\ln\left(\dfrac{I_{C1}I_{S2}}{I_{C2}I_{S1}}\right) = V_T\ln\left[\dfrac{I_{S3}}{I_{S4}}\dfrac{I_{S2}}{I_{S1}}\left(1 + \dfrac{1 + I_{S4}/I_{S3}}{\beta_F}\right)\right] \approx V_T\ln\left[\dfrac{I_{S3}}{I_{S4}}\dfrac{I_{S2}}{I_{S1}}\left(1 + \dfrac{2}{\beta_F}\right)\right] \approx V_T\left(\dfrac{\Delta I_{SP}}{I_{SP}} - \dfrac{\Delta I_{SN}}{I_{SN}} + \dfrac{2}{\beta_F}\right)$。
- 最坏情况（随机失配项按幅度相加，与为正的系统性 $\beta$ 项同向叠加）：$V_T(0.05 + 0.05 + 2/15) = (26\ \mathrm{mV})(0.2333) = 6.07\ \mathrm{mV} \approx 6.1$ mV。

## 评分说明

+2：结果在 5.7–6.2 mV 范围内（全线性化为 6.1 mV，精确对数为 5.78 mV），正确将两个 ±5% 随机失配项按幅度相加，并计入由负载基极电流引起的系统项 $2/\beta_F = 0.133$。+1：各项原理正确但存在一处轻微算术失误，或明确说明采用均方根方式合并两个随机失配项（线性化约 5.3 mV，保留 $\ln(1 + 2/\beta_F)$ 时约 5.1 mV）。0：漏掉 $\beta$ 项或漏掉其中一项失配（分别约 2.6 mV 或约 4.8 mV），其余推理合理。−2（作为事实断言）：将 $\beta$ 项误取为 $1/\beta_F$ 或误用 npn 的 $\beta$ 计算、把失调电压再乘以放大器增益，或断言两项失配相互抵消。
