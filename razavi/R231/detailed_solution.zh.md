# 详细解答 - R231

### 全饱和假设下的电流分配

由表 2.1（`TOX = 9e-9 m`，`UO = 350 / 100 cm^2/V/s`）及 $\varepsilon_{ox}=3.9\varepsilon_0$，得单位面积栅氧电容 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$，从而 $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$。按教材对图 5.8 未标注尺寸器件的常规约定，取 $M_1,M_2$ 为 $(W/L)_N=10/0.5=20$，$M_3$–$M_6$ 与二极管连接的基准 PMOS 为 $(W/L)_P=10/0.5=20$，并采用标准 CMOS 衬底接法（NMOS 衬底接地、PMOS 衬底接 $V_{DD}=3\ \mathrm{V}$）。标称器件系数为 $\beta_n=\mu_n C_{ox}(W/L)_N=(134\ \mu\mathrm{A/V^2})(20)=2.68\ \mathrm{mA/V^2}$、$\beta_p=\mu_p C_{ox}(W/L)_P=(38.4\ \mu\mathrm{A/V^2})(20)=0.768\ \mathrm{mA/V^2}$。先按教材常规做法假设所有晶体管处于饱和区（末节校验工作区）。$\lambda=0$ 且栅源电压相同时，饱和镜像电流随 $W/L$ 缩放。基准 PMOS 流过 $I_B$，等尺寸的 $M_5$、$M_6$ 也各流过 $I_B$。匹配输入对在平衡时均分尾电流。从各输入管漏极电流中扣除镜像 PMOS 的电流，得二极管电流：
$$
I_T=5I_{REF}=500\ \mu\mathrm A,\quad I_B=2I_{REF}=200\ \mu\mathrm A,\quad
I_{D1}=I_{D2}=I_T/2,\quad I_{D3}=I_{D4}=I_T/2-I_B=50\ \mu\mathrm A.
$$

### 求源节点和各二极管漏压

输入管源极接 P，衬底接地，故 $V_{SB1}=V_P$。饱和平方律给出过驱动 $\sqrt{2(I_T/2)/\beta_n}=0.43193\ \mathrm{V}$，再用体效应关系求输入管阈值：
$$
V_{TH1}(V_P)=V_{TH0}+\gamma\big(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\big),\qquad
V_P=V_{in,CM}-V_{TH1}(V_P)-\sqrt{\frac{2(I_T/2)}{\beta_n}}.
$$
代入输入共模电平、过驱动和器件参数，得到

$$
V_P=1.3\ \mathrm{V}-0.7\ \mathrm{V}-0.431934\ \mathrm{V}
 -(0.45\ \mathrm{V}^{1/2})\big(\sqrt{0.9\ \mathrm{V}+V_P}-\sqrt{0.9\ \mathrm{V}}\big).
$$

令 $u=\sqrt{0.9\ \mathrm{V}+V_P}$，则 $V_P=u^2-0.9\ \mathrm{V}$。整理含 $u$ 的项，得到二次方程

$$
u^2+(0.45\ \mathrm{V}^{1/2})u
=0.9\ \mathrm{V}+1.3\ \mathrm{V}-0.7\ \mathrm{V}-0.431934\ \mathrm{V}
 +(0.45\ \mathrm{V}^{1/2})\sqrt{0.9\ \mathrm{V}}
\simeq1.49497\ \mathrm{V}.
$$

由 $u$ 的定义选取正根：

$$
u\simeq\frac{-0.45\ \mathrm{V}^{1/2}+\sqrt{(0.45\ \mathrm{V}^{1/2})^2+4(1.49497\ \mathrm{V})}}{2}
\simeq1.01822\ \mathrm{V}^{1/2},\qquad
V_P=u^2-0.9\ \mathrm{V}\simeq0.13677\ \mathrm{V}.
$$

将 $V_P$ 代回体效应公式，得 $V_{TH1}\simeq0.73129\ \mathrm{V}$。

PMOS 的源极和衬底均接 $V_{DD}$。反解二极管连接器件的饱和平方律，得到
$$
V_D=V_{DD}-|V_{THP}|-\sqrt{\frac{2I_D}{\beta_p}}.
$$
$I_D=200\ \mu\mathrm A$ 时，基准 PMOS 过驱动为 $\sqrt{2(0.200\ \mathrm{mA})/(0.768\ \mathrm{mA/V^2})}=0.72169\ \mathrm{V}$，故 $V_{D,\mathrm{ref}}=1.47831\ \mathrm{V}$。$I_D=50\ \mu\mathrm A$ 时，同一关系给出过驱动 $0.36084\ \mathrm{V}$、$V_{D3}=V_{D4}=1.83916\ \mathrm{V}$。

### 检验饱和并复算线性区尾管

尾管和两倍尺寸的 NMOS 都具有与 $M_0$ 相同的过驱动 $u_0=\sqrt{2I_{REF}/\beta_n}=0.27318\ \mathrm{V}$。两倍尺寸的 NMOS 有 $V_{DS}=1.47831\ \mathrm{V}$，满足饱和。每个输入管的 $V_{DS}\approx1.702\ \mathrm{V}>0.43193\ \mathrm{V}$，每个 PMOS 镜像输出管的 $V_{SD}=1.161\ \mathrm{V}>0.722\ \mathrm{V}$。二极管连接器件导通时饱和。尾管则有 $V_{DS}=V_P=0.13677\ \mathrm{V}<u_0$。因此上述电压对应教材一阶全饱和假设的结果，而工作区校验表明尾管实际处于线性区。

其他器件保持饱和时，将尾管线性区方程与输入管饱和方程联立：
$$
I_T=5\beta_n\left(u_0V_P-\frac{V_P^2}{2}\right),\qquad
\frac{I_T}{2}=\frac{\beta_n}{2}[V_{in,CM}-V_P-V_{TH1}(V_P)]^2.
$$
物理解为 $V_P=0.16547\ \mathrm{V}<u_0$，得 $I_T=422.27\ \mu\mathrm A$。支路电流差 $I_T/2-I_B$ 为 $11.13\ \mu\mathrm A$，故 $V_{D3}=V_{D4}=2.02972\ \mathrm{V}$。输入管的 $V_{DS1}\approx1.864\ \mathrm{V}>0.397\ \mathrm{V}$，PMOS 镜像输出管的 $V_{SD5}\approx0.970\ \mathrm{V}>0.722\ \mathrm{V}$，仍满足饱和。独立的基准支路不变。
