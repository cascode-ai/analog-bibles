# 详细解答 - R006

**思路：** 先由二极管连接判断工作区，再由体效应阈值求电流和栅跨导，最后用导数说明曲线形状。

### 第 1 步 — 端电压与工作区

$V_X$ 端始终低于 3 V，因此是源极；衬底接地：

$$V_{GS}=V_{DS}=V_{DD}-V_X,\qquad V_{SB}=V_X,\qquad I_X=I_D.$$

栅漏短接，且阈值为正，因此只要导通就满足 $V_{DS}\ge V_{GS}-V_{TH}$，处于饱和区。

### 第 2 步 — 体效应阈值

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

代入题给参数，得到（数值式中的电压以 V 计）：

$$V_{TH}(V_X)=0.7+0.45\left(\sqrt{0.9+V_X}-\sqrt{0.9}\right).$$

随源极电位升高，源衬反偏增大，阈值从 0.700 V 升至约 0.970 V。

### 第 3 步 — 电流与栅跨导

令 $\beta=\mu_n C_{ox}W/L$、$u=V_{GS}-V_{TH}$。饱和区一阶 CLM 模型为
$$I_D=\tfrac12\beta u^2(1+\lambda V_{DS}),\qquad
g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS},\,V_{SB}}=\beta u(1+\lambda V_{DS}).$$
根据图中电流方向，$I_X=I_D$。取 $\lambda=0.1\ \mathrm{V^{-1}}$ 并代入上述端电压。当 $V_X=1.5$ V 时，$V_{TH}=0.9702$ V、$u=0.5298$ V，且 $1+\lambda V_{DS}=1.15$，得到 $I_X/\beta=0.1614\ \mathrm{V^2}$、$g_m/\beta=0.6092$ V。$u$ 单调下降且终点仍为正，因此全程导通并饱和。

### 第 4 步 — 扫描斜率与端点

源电压上升时，$V_{GS}$ 和 $V_{DS}$ 同时减小，$V_{SB}$ 增大。令 $F=1+\lambda(3-V_X)$，其中电压用伏特代入。沿扫描求导得
$$-\frac{d I_X}{dV_X}=\beta u F\left(1+\frac{\gamma}{2\sqrt{2|\phi_F|+V_X}}\right)+\tfrac12\beta\lambda u^2=g_m+g_{mb}+g_{ds}.$$
其中 $g_{mb}$ 是固定 $V_{GS},V_{DS}$ 时对 $V_{BS}$ 的偏导，$g_{ds}$ 是固定 $V_{GS},V_{SB}$ 时对 $V_{DS}$ 的偏导。$u$ 和 $F$ 均下降，因此两条曲线均下降。$V_X=0$ 时，$u=2.3$ V、$F=1.30$，得到 $I_X/\beta=3.4385\ \mathrm{V^2}$、$g_m/\beta=2.990$ V。令 $u=0$ 得截止约 1.9652 V，位于题设扫描范围之外。

![电流与栅跨导曲线](/q/R006/solution-curves.zh.svg)
