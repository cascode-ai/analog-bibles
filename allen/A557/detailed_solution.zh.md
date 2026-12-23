# 详细步骤 - A557

把 [图 1] 的内环化简为一个谐振器，闭合外环得到信号与噪声传递函数，在单位圆上计算 NTF，再对 $f_o=f_s/4$ 附近的窄带积分 $|N(f)|^2$。最后代入 12 位判据。

### 第 1 步 — 内环：谐振器

令 $U=X+z^{-1}Y$ 为第一个求和点的输出（注意 [图 1] 中外环 $z^{-1}$ 反馈输入端为 $+$ 号），$V$ 为前向 $z^{-1}$ 模块的输出。内环在该模块之前减去 $z^{-1}V$：

$$
V=z^{-1}\left(U-z^{-1}V\right)
\;\Rightarrow\;
V=\frac{z^{-1}}{1+z^{-2}}\,U .
$$

其极点位于 $z=\pm j$，使它成为 $f_s/4$ 处的谐振器（resonator），即积分器在带通情形下的对应物。

### 第 2 步 — 外环：STF 与 NTF

由 $Y=V+Q$：

$$
Y=\frac{z^{-1}\left(X+z^{-1}Y\right)}{1+z^{-2}}+Q
\;\Rightarrow\;
Y\,\frac{1+z^{-2}-z^{-2}}{1+z^{-2}}=\frac{z^{-1}X}{1+z^{-2}}+Q ,
$$

$$
Y(z)=z^{-1}X(z)+(1+z^{-2})Q(z),\qquad \mathrm{STF}(z)=z^{-1},\quad \mathrm{NTF}(z)=1+z^{-2}.
$$

信号只延迟一个采样周期，噪声的零点位于 $z=\pm j$，即 $f_s/4=f_o$。

### 第 3 步 — 噪声谱密度

在单位圆 $z=e^{j\theta}$（$\theta=2\pi f/f_s$）上计算 $\mathrm{NTF}(z)$，有 $1+e^{-j2\theta}=2e^{-j\theta}\cos\theta$，故 $|1+e^{-j2\theta}|=2|\cos\theta|$。乘以量化白噪声谱密度幅值 $\Delta/\sqrt{6f_s}$ 得 $N(f)=(1+e^{-j4\pi f/f_s})\Delta/\sqrt{6f_s}$，其幅值为

$$
|N(f)|=\frac{\Delta}{\sqrt{6f_s}}\left|1+e^{-j4\pi f/f_s}\right|
=\frac{2\Delta}{\sqrt{6f_s}}\left|\cos\frac{2\pi f}{f_s}\right|.
$$

在 $f_o=f_s/4$ 附近，令 $f=f_o+u$，得 $2\pi f/f_s=\pi/2+2\pi u/f_s$，从而 $\cos(2\pi f/f_s)=-\sin(2\pi u/f_s)$。由于 $f_B\ll f_o$，在带内 $|u|\le f_B/2$ 上满足 $2\pi|u|/f_s\ll 1$，因此

$$
|N(f)|\approx\frac{2\Delta}{\sqrt{6f_s}}\,\frac{2\pi|f-f_o|}{f_s}.
$$

### 第 4 步 — 带内噪声功率与有效值

令 $u=f-f_o$ 从 $-f_B/2$ 变化到 $f_B/2$，对 $|N(f)|^2$ 积分得带内均方噪声功率 $n_o^2$：

$$
n_o^2=\int_{f_1}^{f_2}|N(f)|^2\,df
\approx\frac{4\Delta^2}{6f_s}\int_{-f_B/2}^{f_B/2}\left(\frac{2\pi u}{f_s}\right)^2du
=\frac{4\Delta^2}{6f_s}\,\frac{4\pi^2}{f_s^2}\,\frac{f_B^3}{12}
=\frac{2\pi^2\Delta^2}{9}\left(\frac{f_B}{f_s}\right)^3 .
$$

代入 $f_B/f_s=1/(2M)$，得到均方噪声功率 $n_o^2$ 及对应的带内噪声有效值 $n_o$（Allen 教材习惯用 $n_o$ 表示有效值，尽管题干口语化地称 $n_o$ 为“噪声功率”）：

$$
n_o^2\approx\frac{\pi^2\Delta^2}{36M^3},\qquad n_o\approx\frac{\pi\Delta}{6M^{3/2}} .
$$

该结果与相同过采样因子 $M=f_s/(2f_B)$ 下的一阶低通 $\Delta\Sigma$ 调制器完全一致：带通 $\mathrm{NTF}$ 在 $f_o$ 附近的斜率是低通的 2 倍（$4\pi/f_s$ 对 $2\pi/f_s$，使 $|N|^2$ 增大为 4 倍），而在 $[-f_B/2,f_B/2]$ 上对称积分相比 $[0,f_B]$ 带来 $1/4$ 因子，两者恰好抵消。

### 第 5 步 — 100 MHz 下 12 位所需的带宽

由要求 $n_o\le\Delta/(2^{12}\sqrt{12})$ 得

$$
M^{3/2}\ge\frac{\pi}{6}\,2^{12}\sqrt{12}=\frac{\pi}{\sqrt{3}}\,2^{12}\approx 7.429\times10^3
\;\Rightarrow\;
M\ge 380.74\approx 381 ,
$$

使用未舍入的 $M_{\min}\approx 380.74$ 计算：

$$
f_B=\frac{f_s}{2M}\le\frac{100\ \mathrm{MHz}}{2(380.74)}\approx 131.3\ \mathrm{kHz}\approx 131\ \mathrm{kHz}.
$$

对精确的 $\cos^2$ 谱密度积分可得 $n_{o,\mathrm{exact}}^2=\dfrac{\Delta^2}{6M}\left[1-\dfrac{M}{\pi}\sin\dfrac{\pi}{M}\right]$，算得的带宽同样为 $131.3\ \mathrm{kHz}$（相对差异仅约 $1.1\ \mathrm{ppm}$，因为 $\pi/M\approx 8.25\times10^{-3}\ll 1$），频带以 $f_o=25\ \mathrm{MHz}$ 为中心。
