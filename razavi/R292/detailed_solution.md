# Detailed solution - R292

### Model and device values

Use the saturation model in the accompanying circuit. The drain is at AC ground. After setting the independent input source to zero, the gate sees $R_S=10\ \mathrm{k\Omega}$ to AC ground. The first-order calculation retains the controlled source $g_m v_{GS}$ and $C_{GS}$, treating the 1 mA bias source as ideal. Body effect, output conductance and additional terminal capacitances are omitted from this reduced model.

From $C_{ox}=\epsilon_{ox}/t_{ox}$, the listed $t_{ox}=9$ nm gives $C_{ox}\simeq3.84\ \mathrm{fF/\mu m^2}$. The saturation square-law estimate is

$$
g_m=\sqrt{2\mu_n C_{ox}(W/L)I_D}
=\sqrt{2(134\ \mathrm{\mu A/V^2})(100)(1\ \mathrm{mA})}
\simeq5.18\ \mathrm{mS}.
$$

Use $C_{GS}=\tfrac23WLC_{ox}+W C_{GSO}$, with $C_{GSO}\simeq C_{GDO}$ as a symmetric-overlap estimate because the table supplies the drain-side coefficient. The intrinsic term is $\tfrac23(50\ \mathrm{\mu m})(0.5\ \mathrm{\mu m})(3.84\ \mathrm{fF/\mu m^2})\simeq64$ fF, and the overlap estimate adds $(50\ \mathrm{\mu m})(0.4\ \mathrm{fF/\mu m})=20$ fF, giving $C_{GS}\simeq64+20=84\ \mathrm{fF}$.

### Test the source terminal

<!-- diagram: diagram-01.cir -->

Apply test voltage $V_X$ at the source and take $I_X$ positive into the circuit. If $I_1$ is the capacitor current toward the gate, then

$$
V_X=I_1\left(R_S+\frac{1}{sC_{GS}}\right),\qquad
V_{GS}=-\frac{I_1}{sC_{GS}},\qquad
I_X=I_1-g_mV_{GS}.
$$

The last equation follows because the controlled current is directed into the source node from the drain. Substituting and dividing gives

$$
Z_{out}(s)=\frac{1+sR_SC_{GS}}{g_m+sC_{GS}}.
$$

### Read off the inductance

Rearrange the impedance by subtracting the DC resistance:

$$
Z_{out}-\frac1{g_m}
=\frac{\left(R_S-1/g_m\right)(C_{GS}/g_m)s}{1+(C_{GS}/g_m)s}.
$$

This has the form $R_1\parallel sL=sL/[1+sL/R_1]$ with $R_1=R_S-1/g_m$ and $L/R_1=C_{GS}/g_m$. Thus the inductance of the drawn network, or the coefficient of $s$ in the expansion of $Z_{out}$ about $s=0$, is

$$
L=\frac{C_{GS}}{g_m}\left(R_S-\frac{1}{g_m}\right)
=\frac{84\ \mathrm{fF}}{5.18\ \mathrm{mS}}(10\ \mathrm{k\Omega}-193\ \Omega)
\simeq159\ \mathrm{nH}.
$$

<!-- diagram: diagram-02.cir -->

Since $R_S>1/g_m$, this coefficient is positive. Using just the intrinsic $C_{GS}=64$ fF gives about 121 nH. For the alternative exact representation $R_S\parallel(R_x+sL')$, equating coefficients gives $R_x=R_S/(g_mR_S-1)$ and $L'=R_S^2C_{GS}/(g_mR_S-1)\simeq165$ nH. Both representations give the same port impedance.

### Sensitivity to the omitted small-signal elements

For a fixed AC-grounded bulk, a finite $g_{mb}$ adds a source-to-ground conductance, as does $g_o=1/r_O$. Let $C_P$ denote any additional capacitance directly from source to AC ground. Writing KCL at the gate, $V_G/R_S + sC_{GD}V_G + sC_{GS}(V_G-V_X)=0$, gives

$$
\frac{V_G}{V_X}=\frac{sR_SC_{GS}}{1+sR_S(C_{GS}+C_{GD})}=sR_SC_{GS}+O(s^2).
$$

Writing KCL at the source node gives $I_X = g_m(V_X-V_G) + (g_{mb}+g_o+sC_P)V_X + sC_{GS}(V_X-V_G)$. Substituting $V_G/V_X=sR_SC_{GS}+O(s^2)$ and keeping terms through first order in $s$ yields

$$
\frac{I_X}{V_X}=(g_m+g_{mb}+g_o)+s(C_{GS}+C_P-g_mR_SC_{GS})+O(s^2)
=G_0\left(1-s\,\frac{g_mR_SC_{GS}-C_{GS}-C_P}{G_0}\right)+O(s^2),
$$

where $G_0=g_m+g_{mb}+g_o$. Inverting via $(1-\epsilon)^{-1}=1+\epsilon+O(\epsilon^2)$ gives

$$
Z_{out}(s)\simeq \frac{1}{G_0}
+s\,\frac{g_m R_SC_{GS}-C_{GS}-C_P}{G_0^2}.
$$

For example, including just $g_o\simeq\lambda I_D=0.1$ mS changes the estimate from 159 to about 153 nH. If the body is AC-grounded, evaluating $g_{mb}=g_m\gamma/(2\sqrt{\Phi+V_{SB}})$ requires the DC source-to-body bias $V_{SB}=V_S-V_B$ (with $\Phi=2\Phi_F=0.9\ \mathrm V$ and $\gamma=0.45\ \mathrm{V^{1/2}}$ as tabulated), which is not specified in the problem. For illustration, assuming $V_{SB}=0$ gives $g_{mb}\simeq1.23\ \mathrm{mS}$ and reduces the low-frequency (and exact series–parallel) inductance $C_{GS}(g_mR_S-1)/(g_m+g_{mb})^2$ to about $104\ \mathrm{nH}$ (whereas substituting $g_m\to g_m+g_{mb}$ into $C_{GS}R_S/g_m$ gives about $131\ \mathrm{nH}$). The primary result uses $g_{mb}=0$, matching the supplied test circuit.
