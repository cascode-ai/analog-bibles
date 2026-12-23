令 $R_0 = R_D\|r_O$，$f_0 = 1/(2\pi R_0C_L)$，则输出功率谱密度（PSD）为
$$S_{out}(f) = \left[4kT\left(\gamma g_m + \frac{1}{R_D}\right) + \frac{g_m^2K}{C_{ox}WL}\cdot\frac{1}{f}\right]\frac{R_0^2}{1 + (f/f_0)^2}$$
从 $f_L$ 到 $f_H$ 积分得：
$$\overline{V_{n,out,th}^2} = 4kT\left(\gamma g_m + \frac{1}{R_D}\right)R_0^2 f_0\left[\tan^{-1}\frac{f_H}{f_0} - \tan^{-1}\frac{f_L}{f_0}\right]$$
$$\overline{V_{n,out,1/f}^2} = \frac{g_m^2KR_0^2}{C_{ox}WL}\cdot\frac12\ln\!\left[\frac{f_H^2\,(f_0^2 + f_L^2)}{f_L^2\,(f_0^2 + f_H^2)}\right]$$
总噪声 = 两者之和。

- $M_1$ 的噪声电流（热噪声和闪烁噪声，后者为 $g_m^2K/(C_{ox}WLf)$）和 $R_D$ 的噪声电流流入 $R_0\|C_L$；$r_O$ 无噪声。
- $\int \dfrac{df}{1+(f/f_0)^2} = f_0\tan^{-1}(f/f_0)$ 以及 $\int \dfrac{df}{f[1+(f/f_0)^2]} = \tfrac12\ln\dfrac{f^2}{1+(f/f_0)^2}$。
- 验证：当 $f_H \ll f_0$ 时，两项分别变为 $4kT(\gamma g_m + 1/R_D)R_0^2(f_H - f_L)$ 和 $\dfrac{g_m^2KR_0^2}{C_{ox}WL}\ln\dfrac{f_H}{f_L}$；当 $f_L \to 0$、$f_H \to \infty$ 时，热噪声部分变为 $kT(\gamma g_m + 1/R_D)R_0/C_L$。

## 评分说明

+2：输出功率谱密度（PSD）正确，包含 $R_0 = R_D\|r_O$ 与单极点 $f_0 = 1/(2\pi R_0C_L)$，且热噪声与 $1/f$ 噪声两项积分均正确（反正切与对数形式或其代数等价形式均可，例如在热噪声项中代入 $R_0^2f_0 = R_0/(2\pi C_L)$，或将 $1/f$ 积分因子写为 $\ln(f_H/f_L) - \tfrac12\ln\frac{1+(f_H/f_0)^2}{1+(f_L/f_0)^2}$）；总输出噪声写成均方电压（$\overline{V_{n,out,th}^2} + \overline{V_{n,out,1/f}^2}$）或均方根（rms）电压（$\sqrt{\overline{V_{n,out,th}^2} + \overline{V_{n,out,1/f}^2}}$）均可接受。+1：输出功率谱密度正确且其中一项积分正确，另一项仅有轻微疏漏且不含下方 −2 档的原理性或量纲错误（例如未计极点修正而将 $1/f$ 积分因子写为 $\ln(f_H/f_L)$，并明确说明这是 $f_H \ll f_0$ 时的低频近似）。0：输出功率谱密度正确但两项积分均缺失或存在代数错误（不含下方 −2 档的原理性或量纲错误），或全程一致忽略 $r_O$（在功率谱密度与极点频率 $f_0$ 中均以 $R_D$ 代替 $R_0$）而其余推导与积分均正确。−2（作为事实断言）：将 $r_O$ 计为独立噪声源（额外加上 $4kT/r_O$）、把 $1/f$ 闪烁噪声当作白噪声积分、声称已计入 $\lambda \neq 0$ 却仍将极点频率取为 $1/(2\pi R_DC_L)$、未通过 $g_m^2$（或 $|A_v|^2$）将折算到栅极的闪烁噪声转换至输出端，或最终结果量纲错误。
