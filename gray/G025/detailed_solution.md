# Detailed solution - G025

### 1. Integrate the current along the channel

Since $V_{SB}=0$, the threshold is $V_{t0}$. Define the overdrive $V_{ov}=V_{GS}-V_{t0}$ and $K=\tfrac{k'}2(W/L)$. Let $y$ measure distance from the source and $V(y)$ the channel potential relative to the source.

In the gradual-channel approximation, the magnitude of the inversion charge per unit length is $Q(y)=WC_{ox}[V_{ov}-V(y)]$. The steady drain current $I_D=Q(y)v_d(y)$ is constant along the channel. Substitute the given drift law, with the field magnitude $\mathcal E=dV/dy$ for the rising channel potential:

$$
I_D\left(1+\frac{1}{\mathcal E_c}\frac{dV}{dy}\right)
  =k'W[V_{ov}-V(y)]\frac{dV}{dy}.
$$

Integrate from $y=0$ ($V=0$) to $y=L$ ($V=V_{DS}$):

$$
I_D\left(L+\frac{V_{DS}}{\mathcal E_c}\right)
  = k'W\int_0^{V_{DS}}(V_{ov}-V)\,dV
  = k'W\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right).
$$

The rising branch with velocity saturation is therefore

$$
I_D=\frac{K(2V_{ov}V_{DS}-V_{DS}^2)}{1+V_{DS}/(\mathcal E_cL)}.
$$

The scale $\mathcal E_cL$ has units of voltage. The ratio $V_{DS}/(\mathcal E_cL)$ is the average channel field divided by the critical field. With the field correction removed, the numerator gives the square-law rising branch.

### 2. Find the saturation onset for each model

At a fixed $V_{GS}$, use the rising branch until its slope first reaches zero. Differentiating the velocity-saturation current with respect to $V_{DS}$ gives

$$
\frac{dI_D}{dV_{DS}}
  =K\frac{2V_{ov}-2V_{DS}-V_{DS}^2/(\mathcal E_cL)}
             {[1+V_{DS}/(\mathcal E_cL)]^2}.
$$

The numerator factor $2V_{ov}-2V_{DS}-V_{DS}^2/(\mathcal E_cL)$ is positive at $V_{DS}=0$, decreases for $V_{DS}\ge 0$, and is negative at $V_{DS}=V_{ov}$. Its positive root satisfies $0<V_{DS(act)}<V_{ov}$:

$$
V_{DS(act)}=\mathcal E_cL\left(\sqrt{1+\frac{2V_{ov}}{\mathcal E_cL}}-1\right).
$$

At the root, $2V_{ov}=2V_{DS(act)}+V_{DS(act)}^2/(\mathcal E_cL)$. Substituting this identity into the rising-branch numerator gives $KV_{DS(act)}^2[1+V_{DS(act)}/(\mathcal E_cL)]$. After cancellation, the current at onset is

$$
I_{D(act)}=KV_{DS(act)}^2.
$$

At onset, the quadratic also gives $V_{ov}-V_{DS(act)}=I_{D(act)}/(k'W\mathcal E_c)$. If the local equation in step 1 is solved for $dV/dy$, its denominator $k'W[V_{ov}-V(y)]-I_D/\mathcal E_c$ then vanishes at the drain. This is the limiting point of the gradual-channel rising branch.

For $V_{DS}\ge V_{DS(act)}$, take this value as the constant saturation branch, using the given $\lambda=0$. The rising branch meets the plateau with the same current and zero slope.

For the square law, the rising branch $K(2V_{ov}V_{DS}-V_{DS}^2)$ has slope $2K(V_{ov}-V_{DS})$. The slope reaches zero at $V_{DS}=V_{ov}$, where the current is $KV_{ov}^2$. Use that constant value for $V_{DS}\ge V_{ov}$. The velocity-saturation result approaches the square-law result as $\mathcal E_cL$ increases at fixed $V_{ov}$, since $V_{ov}-V_{DS(act)}=V_{DS(act)}^2/(2\mathcal E_cL)$.

### 3. Evaluate the curves and compare

The common parameters are

$$
\begin{aligned}
K &= \tfrac12(194\ \mathrm{\mu A/V^2})(5/0.5)
     =0.970\ \mathrm{mA/V^2},\\
\mathcal E_cL &= (1.5\times10^6\ \mathrm{V/m})(0.5\times10^{-6}\ \mathrm m)
     =0.750\ \mathrm V.
\end{aligned}
$$

At $V_{GS}=3\ \mathrm V$, $V_{ov}=3.0\ \mathrm V-0.6\ \mathrm V=2.4\ \mathrm V$. Using the onsets and plateau formulas from step 2,

$$
\begin{aligned}
V_{DS(act)}&=(0.750\ \mathrm V)
 \left(\sqrt{1+\frac{2(2.4\ \mathrm V)}{0.750\ \mathrm V}}-1\right)
 \approx 1.2902\ \mathrm V,\\
I_{D(act)}&\approx (0.970\ \mathrm{mA/V^2})(1.2902\ \mathrm V)^2
 \approx 1.615\ \mathrm{mA},\\
KV_{ov}^2&=(0.970\ \mathrm{mA/V^2})(2.4\ \mathrm V)^2
 \approx 5.587\ \mathrm{mA}.
\end{aligned}
$$

For a point on the rising branches, take $V_{DS}=0.25\ \mathrm V$ at the same gate voltage. It is below both onsets. The square-law current is $K[2(2.4\ \mathrm V)(0.25\ \mathrm V)-(0.25\ \mathrm V)^2]\approx 1.1034\ \mathrm{mA}$. Dividing by $1+(0.25\ \mathrm V)/(0.750\ \mathrm V)$ gives about $0.8275\ \mathrm{mA}$ with velocity saturation. At $V_{DS}=1.0\ \mathrm V$, still below both onsets, the same formulas give $3.6860\ \mathrm{mA}$ and $1.5797\ \mathrm{mA}$, respectively.

Apply the step 2 formulas to all three gate voltages. The relative reduction of the saturation current is $1-I_{D(act)}/(KV_{ov}^2)$.

| $V_{GS}$ (V) | $V_{ov}$ and square-law onset (V) | Square-law plateau (mA) | Onset with velocity saturation (V) | Plateau with velocity saturation (mA) | Reduction |
|---|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.3282 | 0.1045 | 33% |
| 2 | 1.4 | 1.901 | 0.8817 | 0.7541 | 60% |
| 3 | 2.4 | 5.587 | 1.290 | 1.615 | 71% |

All six onsets lie within the requested $0$–$3\ \mathrm V$ sweep. Each curve starts at zero, follows its rising branch up to the marked onset, and then stays flat.

![Drain current versus drain–source voltage for both models at VGS = 1, 2, and 3 V. Circles mark the start of each plateau.](/q/G025/solution-curves.svg)

For successive 1 V increases in $V_{GS}$, subtract adjacent plateau currents in the table. The increases are about $0.650$ and $0.861\ \mathrm{mA}$ with velocity saturation and $1.75$ and $3.69\ \mathrm{mA}$ for the square law. At large overdrive, the onset formula gives $V_{DS(act)}\approx\sqrt{2\mathcal E_cLV_{ov}}$ to leading order, so $I_{D(act)}\approx k'W\mathcal E_cV_{ov}$. This near-linear dependence in the large-overdrive limit explains why velocity saturation makes the increments more even.
