# 标准答案 - A040

## 参考答案

由于热噪声（$e_{\mathrm{th}} = 100\ \mathrm{nV/\sqrt{Hz}}$）与 $1/f$ 噪声（转折频率 $f_c = 10{,}000\ \mathrm{Hz} = 10\ \mathrm{kHz}$）互不相关，二者的均方谱密度直接相加：

$$
e_n^2(f) = e_{\mathrm{th}}^2\left(1 + \frac{f_c}{f}\right), \qquad e_n(f) = 100\ \mathrm{nV/\sqrt{Hz}}\,\sqrt{1 + \frac{10^4\ \mathrm{Hz}}{f}}.
$$

- 双对数坐标渐近线：$f \gg 10\ \mathrm{kHz}$ 时平坦于 $100\ \mathrm{nV/\sqrt{Hz}}$；$f \ll 10\ \mathrm{kHz}$ 时按 $f^{-1/2}$ 上升（斜率为每十倍频程 $-1/2$ 个数量级，即 $-10\ \mathrm{dB}/$十倍频程）；两条渐近线相交于 $(10\ \mathrm{kHz},\ 100\ \mathrm{nV/\sqrt{Hz}})$。
- $e_n(f)$ 关键点数值：$1\ \mathrm{Hz}$ 时 $10.0\ \mu\mathrm{V/\sqrt{Hz}}$，$10\ \mathrm{Hz}$ 时 $3.16\ \mu\mathrm{V/\sqrt{Hz}}$，$100\ \mathrm{Hz}$ 时 $1.00\ \mu\mathrm{V/\sqrt{Hz}}$，$1\ \mathrm{kHz}$ 时 $332\ \mathrm{nV/\sqrt{Hz}}$，$10\ \mathrm{kHz}$ 转折点处 $141\ \mathrm{nV/\sqrt{Hz}}$（高出渐近交点 $3\ \mathrm{dB}$），$100\ \mathrm{kHz}$ 时 $105\ \mathrm{nV/\sqrt{Hz}}$，$f \ge 1\ \mathrm{MHz}$ 时 $\to 100\ \mathrm{nV/\sqrt{Hz}}$。
- 等价均方谱密度 $e_n^2(f)$：$10\ \mathrm{kHz}$ 以上平坦于 $10^{-14}\ \mathrm{V^2/Hz}$，$10\ \mathrm{kHz}$ 以下按每十倍频程 $-1$ 个数量级上升（$10\ \mathrm{kHz}$ 处 $2\times 10^{-14}$，$1\ \mathrm{kHz}$ 处 $1.1\times 10^{-13}$，$1\ \mathrm{Hz}$ 处 $10^{-10}\ \mathrm{V^2/Hz}$）。

![双对数坐标下的噪声电压谱密度曲线：10 kHz 以下为斜率 −1/2 的 1/f 区，10 kHz 转折频率处为 141 nV/√Hz，10 kHz 以上趋近 100 nV/√Hz 的平坦热噪声底](/q/A040/solution-curves.zh.svg)

## 评分说明

+2：曲线形态正确（$100\ \mathrm{nV/\sqrt{Hz}}$ 的平坦白噪声区与 $10\ \mathrm{kHz}$ 以下的 $1/f$ 区），所绘物理量对应的双对数斜率正确（绘 $\mathrm{V/\sqrt{Hz}}$ 时为每十倍频程 $-1/2$ 个数量级，绘 $\mathrm{V^2/Hz}$ 时为每十倍频程 $-1$ 个数量级），且标明转折频率位于 $10\ \mathrm{kHz}$；标出若干关键频点数值或转折点处 $+3\ \mathrm{dB}$（$\sqrt{2}$ 倍）抬升更佳。+1：形态与转折频率正确但未定量给出斜率，或个别数值不一致。0：仅作定性文字描述（“低频为 $1/f$、高频平坦”）。−2（作为事实断言）：把 $1/f$ 区画在转折频率以上、对 $\mathrm{V/\sqrt{Hz}}$ 谱密度套用每十倍频程 $-1$ 个数量级的斜率，或将转折频率以上的噪声画成趋于零。
