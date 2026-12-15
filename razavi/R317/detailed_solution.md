# Detailed solution - R317

### 1. Reduce the circuit to its output node

For balanced differential excitation the tail is a virtual ac ground. The ideal source fixes the voltage of the driven gate, so $C_{GS1}$ does not create an input pole. In the half circuit, a diode-connected PMOS load presents $R_{out}=(1/g_{m3})\parallel r_{O1}\parallel r_{O3}$. A current-source PMOS with fixed ac gate bias presents $R_{out}=r_{O1}\parallel r_{O3}$. Both loads attach their small-signal resistance and capacitance to the drain, leaving one independent voltage node.

<!-- diagram: diagram-01.cir -->

The half-circuit input is $v_i=v_{in}/2$ and the corresponding differential gain equals $v_o/v_i$. Let $C_{out}$ collect capacitances from the output to ac ground. It includes both drain junction capacitances and the load's $C_{GS3}$ for a diode connection or $C_{GD3}$ for a fixed ac gate bias. KCL gives $(v_i-v_o)sC_{GD1}=g_{m1}v_i+v_o/R_{out}+sC_{out}v_o$. Thus

$$
H(s)=\frac{v_o}{v_i}
=-\frac{g_{m1}-sC_{GD1}}{1/R_{out}+sC_T}
=-A_0\frac{1-s/\omega_z}{1+s/\omega_p},
\qquad C_T=C_{out}+C_{GD1},\quad
\omega_z=\frac{g_{m1}}{C_{GD1}}.
$$

Here $A_0=g_{m1}R_{out}$ and $\omega_p=1/(R_{out}C_T)$. The phase lag below is the phase accumulated relative to the dc sign, with the frequency response followed continuously from dc.

### 2. Evaluate the phase at falling unity gain

In the dominant single-pole approximation, $|H(j\omega)|=A_0/\sqrt{1+(\omega/\omega_p)^2}$. Solving for unity at positive frequency gives $\omega_u=\omega_p\sqrt{A_0^2-1}$ for $A_0>1$. The associated lag is $\arctan\sqrt{A_0^2-1}<90^\circ$. A diode load can give $A_0\le1$, eliminating the falling crossing.

With feedforward retained, put $k=C_{GD1}/C_T<1$. From the magnitude squared,
$|H(j\omega)|^2=[A_0^2+k^2(\omega/\omega_p)^2]/[1+(\omega/\omega_p)^2]$. At the crossing,

$$
\frac{\omega_u}{\omega_p}=\sqrt{\frac{A_0^2-1}{1-k^2}},\qquad
\phi_{\rm lag}=\arctan(\omega_u/\omega_p)+\arctan(\omega_u/\omega_z)
<90^\circ+\arcsin k.
$$

The second term is bounded because $\omega_u/\omega_z=(k/A_0)(\omega_u/\omega_p)<k/\sqrt{1-k^2}$. Thus a lag of 135° would require $k>1/\sqrt2$. In the usual saturation model the input transistor contributes only overlap to $C_{GD1}$, and the output also carries the drain junctions and load capacitance, so $k$ is small. The conclusion applies to that device-capacitance regime. If the dc inversion is counted as $-180^\circ$, its phase instead continues toward more negative values as frequency increases. A wrapped principal phase is a different convention.
