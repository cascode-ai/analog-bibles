# 参考答案 — G075

所需尾电流为 $I_{\text{TAIL}}\approx206\,\mu\mathrm A$。采用两个匹配的 NMOS，每管宽度 $W\approx20.6\,\mu\mathrm m$，版图沟道长度 $L_{\text{drwn}}=1\,\mu\mathrm m$。

两管源极相连，共用尾电流，故 $I_{d1}+I_{d2}=I_{\text{TAIL}}$。令 $k=k'_nW/L_{\text{eff}}$，$\Delta I_d=I_{d1}-I_{d2}$。在漏极电压足以使导通器件保持饱和的条件下，由题给平方律得
$$
\Delta I_d=\frac{k}{2}V_{id}\sqrt{\frac{4I_{\text{TAIL}}}{k}-V_{id}^2},
\qquad |V_{id}|\le\sqrt{\frac{2I_{\text{TAIL}}}{k}}.
$$
在边界处一管达到截止，再增大输入幅值时另一管承担全部尾电流，因此 $\Delta I_d$ 的最大正值为 $I_{\text{TAIL}}$。

对题给正输入，令 $u=kV_{id}^2/(4I_{\text{TAIL}})$。由 $2\sqrt{u(1-u)}=0.85$ 得
$$
u=\frac{1-\sqrt{1-0.85^2}}{2}=0.23661,\qquad
\frac{k}{I_{\text{TAIL}}}=\frac{4u}{(0.2\,\mathrm V)^2}=23.66\,\mathrm{V^{-2}}.
$$
该根满足传输公式的适用条件 $u\le1/2$。平衡点的差模跨导为 $g_{m0}=\left.d\Delta I_d/dV_{id}\right|_{0}=\sqrt{kI_{\text{TAIL}}}=1.0\,\mathrm{mA/V}$。因此 $I_{\text{TAIL}}=g_{m0}/\sqrt{k/I_{\text{TAIL}}}\approx205.6\,\mu\mathrm A$，且 $k=g_{m0}^2/I_{\text{TAIL}}\approx4.864\,\mathrm{mA/V^2}$。

由 $L_{\text{eff}}=L_{\text{drwn}}-2L_d-X_d=0.82\,\mu\mathrm m$，得到
$$
\frac{W}{L_{\text{eff}}}=\frac{k}{k'_n}\approx25.07,\qquad
W=\frac{k}{k'_n}L_{\text{eff}}
\approx\frac{4.864\,\mathrm{mA/V^2}}{194\,\mu\mathrm{A/V^2}}(0.82\,\mu\mathrm m)
\approx20.6\,\mu\mathrm m.
$$

## 评分说明

- +2 分。用正确的大信号传输特性和平衡点跨导 $g_{m0}=\sqrt{kI_{\text{TAIL}}}$，求得 $I_{\text{TAIL}}$ 在 200–212 µA 范围内、$W$ 在 20–21 µm 范围内，或给出 $W/L_{\text{eff}}\approx25$ 和 $L_{\text{eff}}=0.82\,\mu\mathrm m$。任何满足两项指标且计算依据正确的设计均得 +2 分。
- +1 分。尾电流和所需宽长比正确，但因取 $L_{\text{eff}}=1\,\mu\mathrm m$ 得到 $W=25\,\mu\mathrm m$，或出现一处失误。
- 0 分。方法正确但两项结果均有错误，或只满足一项指标。
- −2 分。将下列任一说法当作正确结论。可用小信号关系 $g_{m0}(0.2\,\mathrm V)=0.85I_{\text{TAIL}}$ 计算第二项指标（得到约 235 µA），差分对的跨导为 $g_{m0}=\sqrt{2kI_{\text{TAIL}}}$，或应取 $u>1/2$ 的根。
