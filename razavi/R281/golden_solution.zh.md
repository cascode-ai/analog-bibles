在固定 $V_{DS}$、温度及模型参数时，漏压因子与 $V_{GS}$ 无关。

$$g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS},T}=\mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}(1-e^{-V_{DS}/V_T})=\frac{I_D}{V_T}.$$

$$g_m \approx \mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}\qquad (V_{DS}\gg V_T).$$

当 $V_{DS}=4V_T$ 时，忽略的指数项约为 0.0183。
- $g_m = \partial I_D/\partial V_{GS} = I_D/V_T$。注意：在数值上，它等于同一器件在相同 $V_{GS}$ 下处于深线性区（deep triode region）时的 $1/R_{on}$。

## 评分说明

- +2：从题给模型得到 $g_m=I_D/V_T$ 或等价的饱和显式式；先保留漏压因子求导也正确。
- +1：求导思路正确但有轻微系数错误，或说明扩展模型的斜率因子 $\zeta$，并识别题给指数对应 $\zeta=1$，但未完成代回。
- 0：求导过程有依据，但最终式错误。仅给扩展模型且未联系题设，也不能据此给分。
- −2：明确采用强反型平方律跨导或断言 $g_m=I_DV_T$。
