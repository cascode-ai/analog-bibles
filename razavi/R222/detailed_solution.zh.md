# 详细解答 - R222

### 求电流过渡与截止边界

令 $k=\mu_n C_{ox}(W/L)$，$u_1,u_2$ 为两管的栅极过驱动。两管均导通且饱和时，$I_{D1}=ku_1^2/2$、$I_{D2}=ku_2^2/2$。共用源极且尾电流固定，故
$$
u_1-u_2=\Delta V_{in},\qquad u_1^2+u_2^2=2I_{SS}/k.
$$
两管过驱动之和为正，且 $(u_1+u_2)^2=4I_{SS}/k-\Delta V_{in}^{\,2}$。两管平方律电流相减得
$$
I_{D1}-I_{D2}=\tfrac{k}{2}\Delta V_{in}\sqrt{4I_{SS}/k-\Delta V_{in}^{\,2}}.
$$
较弱管的过驱动降为零时截止，另一只管承载全部 $I_{SS}$。故两个边界为 $\pm D$，其中 $D=\Delta V_{in1}=\sqrt{2I_{SS}/k}$。超过边界后，电流差固定为 $-I_{SS}$ 或 $+I_{SS}$。将 $I_{SS}$ 与电流差分别相加和相减再除以二，即得两管电流。

### 求导并检查边界连接

令 $z=\Delta V_{in}/D$。在 $|z|\le1$ 内，电流差为 $I_{SS}z\sqrt{2-z^2}$。对 $\Delta V_{in}$ 求导得
$$
G_m=\sqrt{kI_{SS}}\frac{\sqrt{2}(1-z^2)}{\sqrt{2-z^2}}.
$$
归一化因子为偶函数，当 $|z|$ 由 0 增至 1 时从 $1$ 降到 $0$。所以峰值 $G_{m,\mathrm{peak}}=\sqrt{kI_{SS}}$ 位于平衡点，此时 $I_{D1}=I_{D2}=I_{SS}/2$。两处边界上，电流曲线都以零斜率接入平台。$G_m$ 连续降至零，并在接入零值段处形成折角。

### 用面积解释峰值变化

由微积分基本定理，
$$
\int_{-\infty}^{\infty}G_m\,d(\Delta V_{in})
=[I_{D1}-I_{D2}]_{-D}^{D}=2I_{SS}.
$$
面积的单位是电流，且保持不变。非零区间内的平均高度为 $2I_{SS}/(2D)=I_{SS}/D$。增大 $W/L$ 会缩小 $D$，使平均高度增大。归一化因子只依赖 $z$，故峰值与平均高度的比值不变。本题中 $G_{m,\mathrm{peak}}/\overline{G_m}=\sqrt{2}$，两者都正比于 $\sqrt{W/L}$。电流曲线在横向压缩，因此经过原交点时过渡更陡。

### 同一尾电流下对比两种尺寸

图中取 $I_{SS}=1.00\ \mathrm{mA}$，示例 $k$ 为 $8$ 和 $32\ \mathrm{mA/V^2}$，对应 $\mu_n C_{ox}$ 固定时 $W/L$ 增大为四倍。由 $D=\sqrt{2I_{SS}/k}$ 得边界从 $\pm0.50$ 移到 $\pm0.25\ \mathrm{V}$，由 $G_{m,\mathrm{peak}}=\sqrt{kI_{SS}}$ 得峰值从 $2.828$ 升到 $5.657\ \mathrm{mS}$。对较大的器件，$\Delta V_{in}=0.125\ \mathrm{V}$ 时 $z=0.5$，代入得 $I_{D1}\approx0.831\ \mathrm{mA}$、$I_{D2}\approx0.169\ \mathrm{mA}$、$G_m\approx4.536\ \mathrm{mS}$。两条 $G_m$ 曲线的面积均为 $2.00\ \mathrm{mA}$。

![由换向公式计算的两支路电流](/q/R222/solution-currents.zh.svg)

![由电流差求导得到的总跨导](/q/R222/solution-gm.zh.svg)
