**金属 4**（与铝互连时的最优选择相同）。在尺寸不变的前提下改用铜互连后，电阻率减半，因而每一层的方块电阻（sheet resistance）都减半（金属 1–3 为 $40\ \mathrm{m}\Omega/\square$，金属 4 为 $20\ \mathrm{m}\Omega/\square$），而对衬底电容仅由几何尺寸和介质决定，保持不变。因此每一层的延迟都减半，各层排序保持不变。

对于 $L = 1000\ \mu\mathrm{m}$，按分布式线 Elmore 延迟 $T_D = \tfrac12 R_{\mathrm{wire}}C_{\mathrm{wire}} = \tfrac12 R_\square L^2(C_{pp} + C_f/W)$ 计算（使用未舍入的 $R_{\mathrm{wire}} = R_\square L/W$ 与 $C_{\mathrm{wire}} = (C_{pp}W + C_f)L$）：
- 金属 1（$W = 0.35\ \mu\mathrm{m}$，$40\ \mathrm{m}\Omega/\square$）：$R \approx 114.3\ \Omega$，$C = 90.5\ \mathrm{fF}$，$T_D \approx 5.17\ \mathrm{ps}$（或 $\approx 5.2\ \mathrm{ps}$）。
- 金属 2（$W = 0.45\ \mu\mathrm{m}$，$40\ \mathrm{m}\Omega/\square$）：$R \approx 88.9\ \Omega$，$C = 56.75\ \mathrm{fF}$，$T_D \approx 2.52\ \mathrm{ps}$（或 $\approx 2.5\ \mathrm{ps}$）。
- 金属 3（$W = 0.50\ \mu\mathrm{m}$，$40\ \mathrm{m}\Omega/\square$）：$R = 80.0\ \Omega$，$C = 44.5\ \mathrm{fF}$，$T_D = 1.78\ \mathrm{ps}$（或 $\approx 1.8\ \mathrm{ps}$）。
- 金属 4（$W = 0.60\ \mu\mathrm{m}$，$20\ \mathrm{m}\Omega/\square$）：$R \approx 33.3\ \Omega$，$C = 34.2\ \mathrm{fF}$，$T_D = 0.570\ \mathrm{ps}$。

（采用其他一致的成比例延迟定义，例如集总时间常数 $RC$ 或 50% 阶跃响应延迟 $\approx 0.38\,RC$，同样都减半且仍选择金属 4。）

## 评分说明

+2：选择金属 4，并满足以下任一依据：(a) 采用减半后的方块电阻正确计算各层铜互连的 $R$ 与 $C$（和／或按任意一致的成比例延迟定义，如 $T_D = \tfrac12 RC$、$0.38\,RC$ 或 $RC$ 计算延迟，数值误差在 $\pm 5\%$ 以内）；或 (b) 结合题给参数明确论证：改用铜使各层 $R_\square$ 同比例减半而电容不变，且金属 4 同时具有最小的单位长度电阻 $R/L = R_\square/W$ 与最小的单位长度电容 $C/L = C_{pp}W + C_f$（或 $R_\square(C_{pp} + C_f/W)$ 中的每一项均在金属 4 处最小）。+1：选择金属 4，但有单处轻微数值计算笔误，或忘记将 $R_\square$ 减半而其余各层 $R$、$C$ 与延迟计算正确，或因疏漏遗漏了边缘电容项（排序不变）。0：选择金属 4 但仅给出笼统的定性理由，或仅断言“铝互连排序保持不变”而未结合题给参数说明为何金属 4 延迟最小。-2（作为事实断言）：选择其他任一层金属；声称导线电容会随导体金属材料而改变；将单位长度边缘电容乘以线宽 $W$；或将导线电阻按 $R_\square W/L$ 计算。
