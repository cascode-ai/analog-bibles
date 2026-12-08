当 $V_{in}$ 从 0 变化到 $V_{DD}$ 时，画出图 3.80(d) 所示电路中 $V_{out}$ 随 $V_{in}$ 变化的草图。指出重要的转折点。

### 教材共用条件

除非另有说明，以下习题采用表 2.1 所列器件数据，必要时假设 $V_{DD}=3\,\mathrm V$。所有器件尺寸均为有效值，单位为微米。

除非另有说明，本书假定所有 NFET 的衬底接最低电源电位（通常为地），所有 PFET 的衬底接最高电源电位（通常为 $V_{DD}$）。

表 2.1　NMOS 和 PMOS 器件的 Level 1 SPICE 模型。

| 参数 | NMOS（表 2.1） | PMOS（表 2.1） | 含义 |
| --- | --- | --- | --- |
| LEVEL | 1 | 1 | SPICE 模型级别 |
| VTO | $0.7\,\mathrm V$ | $-0.8\,\mathrm V$ | $V_{SB}$ 为零时的阈值电压 |
| GAMMA | $0.45\,\mathrm{V^{1/2}}$ | $0.4\,\mathrm{V^{1/2}}$ | 体效应系数 |
| PHI | $0.9\,\mathrm V$ | $0.8\,\mathrm V$ | $2\Phi_F$ |
| UO | $350\,\mathrm{cm^2/(V\cdot s)}$ | $100\,\mathrm{cm^2/(V\cdot s)}$ | 沟道迁移率 |
| TOX | $9\times10^{-9}\,\mathrm m$ | $9\times10^{-9}\,\mathrm m$ | 栅氧化层厚度 |
| LAMBDA | $0.1\,\mathrm{V^{-1}}$ | $0.2\,\mathrm{V^{-1}}$ | 沟道长度调制系数 |
