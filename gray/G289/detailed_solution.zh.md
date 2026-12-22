# 详细步骤 - G289

当反馈系数 $f$ 与频率无关时，环路增益（loop gain）为 $T(j\omega)=f\,a(j\omega)$：其相位与 $a(j\omega)$ 完全相同，幅值则按常数 $f$ 均匀缩放。因此，开环伯德图直接决定了两个问题的答案。由于三个开环极点全部位于左半平面且相位从 $0^\circ$ 单调下降至 $-270^\circ$，当 $\angle a=-180^\circ$ 处 $|af|=1$ 时系统恰好进入不稳定边界；而 $60^\circ$ 相位裕度要求在 $\angle a=-180^\circ+60^\circ=-120^\circ$ 处满足 $|af|=1$。

### 第 1 步 — 开环传递函数

低频增益为 $a_0=200$，三个负实极点分别位于 $1\ \mathrm{MHz}$、$2\ \mathrm{MHz}$ 和 $4\ \mathrm{MHz}$。为避免与反馈系数 $f$ 混淆，记以 MHz 为单位的频率为 $x=\omega/(2\pi\times 1\ \mathrm{MHz})$，则
$$
a(jx)=\frac{200}{(1+jx)(1+jx/2)(1+jx/4)},
$$
$$
|a|_{\mathrm{dB}}=20\log_{10}200-10\log_{10}\!\left[(1+x^2)\left(1+\frac{x^2}{4}\right)\left(1+\frac{x^2}{16}\right)\right],\qquad
\angle a=-\left(\tan^{-1}x+\tan^{-1}\frac x2+\tan^{-1}\frac x4\right),
$$
其中 $20\log_{10}200\approx 46.0\ \mathrm{dB}$。

### 第 2 步 — 伯德图

增益渐近线（asymptote）在 $1\ \mathrm{MHz}$ 以下平坦保持在 $46.0\ \mathrm{dB}$，随后在 $1\ \mathrm{MHz}$ 处转为 $-20\ \mathrm{dB/dec}$，在 $2\ \mathrm{MHz}$ 处转为 $-40\ \mathrm{dB/dec}$（此处渐近线为 $40.0\ \mathrm{dB}$），在 $4\ \mathrm{MHz}$ 处转为 $-60\ \mathrm{dB/dec}$（此处渐近线为 $28.0\ \mathrm{dB}$）。每个极点在其自身转折频率处贡献 $-45^\circ$，高频时趋于 $-90^\circ$，因此总相位从 $0^\circ$ 单调下降至 $-270^\circ$。由第 1 步算得的精确数值如下：

| 频率 $x$ (MHz) | 0.1 | 1 | 1.63 | 2 | 3.74 | 4 | 10 | 20 |
|---|---|---|---|---|---|---|---|---|
| $\lvert a\rvert$ (dB) | 46.0 | 41.8 | 37.5 | 35.1 | 25.0 | 23.7 | 3.2 | $-14.2$ |
| $\angle a$ | $-10.0^\circ$ | $-85.6^\circ$ | $-120^\circ$ | $-135^\circ$ | $-180^\circ$ | $-184.4^\circ$ | $-231.2^\circ$ | $-250.1^\circ$ |

例如在 $x=2\ \mathrm{MHz}$ 处，$|a|=200/\sqrt{5\cdot2\cdot1.25}=56.6$（$35.1\ \mathrm{dB}$），$\angle a=-(63.4^\circ+45^\circ+26.6^\circ)=-135^\circ$（因 $\tan^{-1}2+\tan^{-1}(1/2)=90^\circ$，此处精确为 $-135^\circ$）。

![开环增益（dB）随对数频率变化的曲线，渐近线在 1、2、4 MHz 处转折](/q/G289/solution-gain.zh.svg)

![开环相位随对数频率变化的曲线，在 1.63 MHz 处经过 −120°，在 3.74 MHz 处经过 −180°](/q/G289/solution-phase.zh.svg)

### 第 3 步 — 恰好引起不稳定的反馈系数

当分母虚部为零且实部为负时，开环相位达到 $-180^\circ$。展开归一化分母
$$
(1+s_n)\left(1+\frac{s_n}{2}\right)\left(1+\frac{s_n}{4}\right)=\frac{s_n^3+7s_n^2+14s_n+8}{8}
$$
并令 $s_n=jx$，虚部 $x(14-x^2)/8$ 在正频率 $x_{180}=\sqrt{14}\approx 3.74\ \mathrm{MHz}$（$\omega_{180}=2\pi\sqrt{14}\ \mathrm{Mrad/s}$）处为零。此处实部为 $(8-7\cdot14)/8=-11.25$，因此
$$
|a(jx_{180})|=\frac{200}{11.25}=\frac{160}{9}\approx 17.8\quad(25.0\ \mathrm{dB}).
$$
环路增益在 $-180^\circ$ 处恰好达到单位增益的条件是
$$
f=\frac{1}{|a(jx_{180})|}=\frac{11.25}{200}=\frac{9}{160}=0.05625\approx 0.0563 .
$$
由于相位从 $0^\circ$ 单调下降至 $-270^\circ$，$T(j\omega)$ 仅穿过负实轴一次。当 $f>0.05625$ 时，$|T(jx_{180})|>1$，闭环极点进入右半平面（亦与劳斯–赫尔维茨判据 $7\cdot 14 > 8(1+200f) \iff f < 0.05625$ 一致），环路不稳定。

### 第 4 步 — 给出 $60^\circ$ 相位裕度的反馈系数

$60^\circ$ 相位裕度意味着环路增益单位增益交点（$|T|=1$）必须落在 $\angle a=-180^\circ+60^\circ=-120^\circ$ 处。数值求解
$$
\tan^{-1}x+\tan^{-1}\frac x2+\tan^{-1}\frac x4=120^\circ
$$
得 $x_{120}\approx 1.634\ \mathrm{MHz}$（$1.63\ \mathrm{MHz}$），此处
$$
|a(jx_{120})|=\frac{200}{\sqrt{(1+1.634^2)(1+1.634^2/4)(1+1.634^2/16)}}\approx 74.85\quad(37.5\ \mathrm{dB}).
$$
令该处 $|af|=1$，得
$$
f=\frac{1}{|a(jx_{120})|}\approx \frac{1}{74.85}\approx 0.0134 .
$$
作为合理性检查，$f_{60^\circ}\approx 0.0134$ 远小于临界值 $f_{\text{instab}}=0.05625$，此时增益裕度约为 $20\log_{10}(0.05625/0.01336)\approx 12.5\ \mathrm{dB}$，环路具有良好的稳定裕度。

因此，$f=0.05625\approx 0.0563$ 时恰好引起不稳定，$f\approx 0.0134$ 时给出 $60^\circ$ 相位裕度。
