# 详细步骤 - R056

**思路：** 先统一换算表 2.1，推导饱和与输出阻抗约束，再按教材 0.5-μm 工艺惯例得到一阶最小尺寸设计。折叠器件的各电容均使用相同符号和数值基线。

### 第 1 步 — 工艺参数换算与符号定义

令 $L_{\mathrm{eff}}$ 为有效沟道长度，$W$ 为两个栅指的总宽度，$V_{ov}=V_{GS}-V_{TH}$ 为过驱动电压。由 TOX 得 $t_{ox}=9\,\mathrm{nm}$，由 UO 得 $\mu_n=350\,\mathrm{cm^2/(V\,s)}=0.035\,\mathrm{m^2/(V\,s)}$。取 $\varepsilon_{ox}=3.9\varepsilon_0$、$\varepsilon_0\simeq8.854\times10^{-12}\,\mathrm{F/m}$：

$$C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}
=\frac{3.9(8.854\times10^{-12}\,\mathrm{F/m})}{9\times10^{-9}\,\mathrm m}
\simeq3.83673\times10^{-3}\,\mathrm{F/m^2}
=3.83673\,\mathrm{fF/\mu m^2},$$

$$\mu_nC_{ox}\simeq(0.035\,\mathrm{m^2/(V\,s)})
(3.83673\times10^{-3}\,\mathrm{F/m^2})
=134.29\,\mathrm{\mu A/V^2}.$$

后续计算保留未舍入值。其余题表参数统一映射如下：

| 题表参数 | 下文符号 | 换算值 |
|---|---|---|
| LAMBDA | $\lambda$ | $0.1\,\mathrm{V^{-1}}$ |
| LD | $L_D$ | $0.08\,\mathrm{\mu m}$ |
| CGDO | $C_{ov}$ | $0.4\,\mathrm{fF/\mu m}$ |
| CJ | $C_j$ | $0.56\,\mathrm{fF/\mu m^2}$ |
| CJSW | $C_{jsw}$ | $0.0035\,\mathrm{fF/\mu m}$ |
| PB | $V_j$ | $0.9\,\mathrm V$ |
| MJ、MJSW | $m_j,\ m_{jsw}$ | $0.45,\ 0.2$ |

采用通常的对称交叠假设，$C_{GSO}=C_{GDO}=C_{ov}$。特别地，$1\,\mathrm{F/m}=10^9\,\mathrm{fF/\mu m}$，所以题给侧壁系数 $0.35\times10^{-11}\,\mathrm{F/m}$ 仅为 $0.0035\,\mathrm{fF/\mu m}$。

### 第 2 步 — 饱和边界与宽长比约束

导通的长沟道 NMOS 在 $V_{DS}\ge V_{ov}>0$ 时饱和。漏源电压低至 $V_{DS,\min}=0.4\,\mathrm V$ 仍须工作，因此：

$$0<V_{ov}\le0.4\,\mathrm V.$$

一阶平方律给出：

$$I_D=\frac{\mu_nC_{ox}}2\frac{W}{L_{\mathrm{eff}}}V_{ov}^2,\qquad
\frac{W}{L_{\mathrm{eff}}}
=\frac{2I_D}{\mu_nC_{ox}V_{ov}^2}
\ge\frac{2(0.5\,\mathrm{mA})}
{(134.29\,\mathrm{\mu A/V^2})(0.4\,\mathrm V)^2}
\simeq46.54.$$

选 $V_{ov}=0.4\,\mathrm V$ 可使给定长度下的宽度最小。较小过驱动可增加饱和裕量，但宽度按 $1/V_{ov}^2$ 增大。

作为对照，若所要求的 $0.5\,\mathrm{mA}$ 是 $V_{DS}=0.4\,\mathrm V$ 处的实际电流，保留沟道长度调制得：

$$I_D=\frac{\mu_nC_{ox}}2\frac{W}{L_{\mathrm{eff}}}V_{ov}^2(1+\lambda V_{DS}),
\qquad \frac{W}{L_{\mathrm{eff}}}\ge\frac{46.54}{1.04}\simeq44.75.$$

这两个下界分别属于所声明的模型。饱和约束的是过驱动电压，而不是 $V_{GS}$ 本身。

### 第 3 步 — 输出阻抗与有效长度

一阶输出阻抗为：

$$r_O\simeq\frac1{\lambda I_D}\ge20\,\mathrm{k\Omega}
\quad\Longrightarrow\quad
\lambda\le\frac1{(20\,\mathrm{k\Omega})(0.5\,\mathrm{mA})}
=0.1\,\mathrm{V^{-1}}.$$

对于一致的模型 $I_D=I_{D0}(1+\lambda V_{DS})$，求导时固定 $I_{D0}$：

$$g_{ds}=\lambda I_{D0}=\frac{\lambda I_D}{1+\lambda V_{DS}},\qquad
r_O=\frac{1+\lambda V_{DS}}{\lambda I_D}.$$

在 $V_{DS}=0.4\,\mathrm V$、$\lambda=0.1\,\mathrm{V^{-1}}$、实际 $I_D=0.5\,\mathrm{mA}$ 下，得 $r_O=20.8\,\mathrm{k\Omega}$。该工作点的精确不等式等价于 $\lambda\le[\,I_Dr_{O,\min}-V_{DS}\,]^{-1}=0.104167\,\mathrm{V^{-1}}$。

单看题表，未印出 $\lambda$ 的参考长度；$L_D$ 是侧向扩散长度，所以这种字面读法给出宽长比，而不能单独确定绝对尺寸。本解采用教材 0.5-μm 工艺惯例，即 $L_{\mathrm{eff,ref}}=0.5\,\mathrm{\mu m}$ 时 $\lambda=0.1\,\mathrm{V^{-1}}$，且 $\lambda\propto1/L_{\mathrm{eff}}$。

因此一阶约束给出：

$$\lambda=(0.1\,\mathrm{V^{-1}})
\frac{0.5\,\mathrm{\mu m}}{L_{\mathrm{eff}}}
\le0.1\,\mathrm{V^{-1}}
\quad\Longrightarrow\quad L_{\mathrm{eff}}\ge0.5\,\mathrm{\mu m}.$$

固定过驱动时，$W\propto L_{\mathrm{eff}}$，沟道面积随 $L_{\mathrm{eff}}^2$ 增大，所以取 $L_{\mathrm{eff}}=0.5\,\mathrm{\mu m}$。一阶宽度为 $W\simeq46.54(0.5\,\mathrm{\mu m})=23.27\,\mathrm{\mu m}$；同一长度下保留 1.04 电流因子，得 $W\simeq22.38\,\mathrm{\mu m}$。若报告绘制长度，$L_{\mathrm{drawn}}=L_{\mathrm{eff}}+2L_D=0.66\,\mathrm{\mu m}$。

这里的“最小尺寸”指一阶设计判据。含 CLM 的对照保留相同的 0.5-μm 有效长度并具有输出阻抗裕量，并非重新优化精确阻抗不等式；同一反比标定下，后者允许 $L_{\mathrm{eff}}=0.48\,\mathrm{\mu m}$。

### 第 4 步 — 饱和区栅电容

在准静态饱和近似下，沟道部分以 $2/3$ 因子计入 $C_{GS}$，$C_{GD}$ 只保留交叠项：

$$C_{GS}=\frac23WL_{\mathrm{eff}}C_{ox}+WC_{ov},\qquad
C_{GD}=WC_{ov}.$$

代入未舍入的一阶宽度，$WL_{\mathrm{eff}}C_{ox}\simeq44.6429\,\mathrm{fF}$、$WC_{ov}\simeq9.3085\,\mathrm{fF}$，因此：

$$C_{GS}\simeq\frac23(44.6429\,\mathrm{fF})+9.3085\,\mathrm{fF}
=39.07\,\mathrm{fF}\simeq39.1\,\mathrm{fF},\qquad
C_{GD}\simeq9.31\,\mathrm{fF}.$$

同长度含 CLM 宽度对应的结果为 $37.57\,\mathrm{fF}$、$8.95\,\mathrm{fF}$。

### 第 5 步 — 折叠漏区结电容：零偏与反偏

两个宽度为 $W/2$ 的栅指共用一个中央漏区，其横向尺寸为 $E=3\,\mathrm{\mu m}$。按教材结电容模型将四边全计：

$$A_D=\frac{WE}{2},\qquad P_D=W+2E.$$

一阶设计给出 $A_D\simeq34.9069\,\mathrm{\mu m^2}$、$P_D\simeq29.2713\,\mathrm{\mu m}$。零偏时：

$$C_{DB}(0)=A_DC_j+P_DC_{jsw}
\simeq19.5479\,\mathrm{fF}+0.10245\,\mathrm{fF}
=19.6503\,\mathrm{fF}\simeq19.7\,\mathrm{fF}.$$

反偏 $V_{DB}\ge0$ 时，两项分别使用题表指数：

$$C_{DB}(V_{DB})=
\frac{A_DC_j}{(1+V_{DB}/V_j)^{m_j}}+
\frac{P_DC_{jsw}}{(1+V_{DB}/V_j)^{m_{jsw}}}.$$

源体处于相同参考电位时，最低工作偏置为 $V_{DB}=V_{DS}=0.4\,\mathrm V$，因此：

$$C_{DB}(0.4\,\mathrm V)
\simeq\frac{19.5479\,\mathrm{fF}}{(1+0.4/0.9)^{0.45}}
+\frac{0.10245\,\mathrm{fF}}{(1+0.4/0.9)^{0.2}}
=16.6618\,\mathrm{fF}\simeq16.7\,\mathrm{fF}.$$

两种定尺寸口径如下：

| 物理量 | 一阶定尺寸 | 相同长度下含 CLM 的电流定尺寸 |
|---|---|---|
| $L_{\mathrm{eff}}$（$\mathrm{\mu m}$） | 0.50 | 0.50 |
| $W$（$\mathrm{\mu m}$） | 23.27 | 22.38 |
| $C_{GS}$（fF） | 39.1 | 37.6 |
| $C_{GD}$（fF） | 9.31 | 8.95 |
| $C_{DB}(0)$（fF） | 19.7 | 18.9 |
| $C_{DB}(0.4\,\mathrm V)$（fF） | 16.7 | 16.0 |

若扣除两条靠栅边，改取 $P_D=2E$；一阶零偏结果仅减少 $WC_{jsw}\simeq0.0814\,\mathrm{fF}$，在 0.4 V 反偏时约减少 $0.0757\,\mathrm{fF}$。应说明口径，不能把共享漏区面积加倍为 $WE$。更长沟道或更小过驱动也是带裕量的可行设计，代价是尺寸和电容增大。
