# Detailed solution - G023

### Step 1 — Derive the triode current

Use the chapter's piecewise velocity–field model with the specified critical field $\mathcal E_c$. With $V_{SB}=0$, take $V_t=V_{t0}=0.6\ \mathrm V$. Let $V_{ov}=V_{GS}-V_t$, $K=(k'/2)(W/L)$ and $V_c=\mathcal E_cL$. Let $y$ measure distance from the source and $V(y)$ be the local channel voltage relative to the source. The field magnitude is $\mathcal E=dV/dy$. With electron mobility $\mu_n$ and oxide capacitance per area $C_{ox}$, $k'=\mu_n C_{ox}$ and the drift speed is

$$
v_d(\mathcal E)=
\begin{cases}
\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c), & 0\le\mathcal E\le\mathcal E_c,\\
v_{scl}=\mu_n\mathcal E_c/2, & \mathcal E\ge\mathcal E_c.
\end{cases}
$$

The two branches give the same speed at $\mathcal E_c$. In the gradual-channel approximation, the inversion-charge magnitude per unit length is $Q(y)=WC_{ox}[V_{ov}-V(y)]$, and $I_D=Q(y)v_d(y)$ is constant along the channel. With the low-field branch,

$$
I_D\left(1+\frac{\mathcal E}{\mathcal E_c}\right)=k'W[V_{ov}-V(y)]\mathcal E .
$$

Integrate from the source $(y,V)=(0,0)$ to the drain $(L,V_{DS})$:

$$
I_D\left(L+\frac{V_{DS}}{\mathcal E_c}\right)=k'W\int_0^{V_{DS}}(V_{ov}-V)\,dV
=k'W\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right).
$$

Thus, up to the critical-field onset, $I_D=K(2V_{ov}V_{DS}-V_{DS}^2)/(1+V_{DS}/V_c)$.

### Step 2 — Determine the saturation onsets

At fixed current the inversion charge decreases toward the drain, so the drift speed required to carry the current rises toward the drain. On the low-field branch, the field rises along with the speed. The drain therefore reaches $\mathcal E_c$ first. Write $v_a=V_{DS(act)}$. At onset the local drain current is

$$
I_{D(act)}=WC_{ox}(V_{ov}-v_a)v_{scl}=KV_c(V_{ov}-v_a).
$$

Equate this to the integrated current at $V_{DS}=v_a$. Multiplying through by $1+v_a/V_c$ and dividing by $K$ gives $2V_{ov}v_a-v_a^2=(V_c+v_a)(V_{ov}-v_a)$. Solving and substituting back gives

$$
v_a=\frac{V_cV_{ov}}{V_c+V_{ov}},\qquad I_{D(act)}=\frac{KV_{ov}^2}{1+V_{ov}/V_c}.
$$

Every $v_a$ lies between zero and $V_{ov}$. With $\lambda=0$ the current stays at $I_{D(act)}$ for $V_{DS}\ge v_a$. Before $v_a$, the rising branch is concave down. Differentiation gives its left-hand slope at the boundary as $KV_{ov}^2/(V_c+2V_{ov})>0$. The slope to the right is zero, so the curve is continuous with a corner.

The square-law triode current is $K(2V_{ov}V_{DS}-V_{DS}^2)$. Its slope $2K(V_{ov}-V_{DS})$ falls to zero at $V_{DS}=V_{ov}$, where the rising branch joins the plateau $KV_{ov}^2$ tangentially.

### Step 3 — Compute and compare the curves

From $W/L=10$ and the given $k'$, $K=0.970\ \mathrm{mA/V^2}$. The critical-field scale is $V_c=(1.5\times10^6\ \mathrm{V/m})(10\times10^{-6}\ \mathrm m)=15\ \mathrm V$. At $V_{GS}=3\ \mathrm V$, $V_{ov}=2.4\ \mathrm V$, so

$$
\begin{aligned}
v_a &= \frac{(15\ \mathrm V)(2.4\ \mathrm V)}{15\ \mathrm V+2.4\ \mathrm V}=2.069\ \mathrm V,\\
I_{D(act)} &= \frac{(0.970\ \mathrm{mA/V^2})(2.4\ \mathrm V)^2}{1+(2.4\ \mathrm V)/(15\ \mathrm V)}
=4.817\ \mathrm{mA}.
\end{aligned}
$$

At the same gate bias, $V_{DS}=1.0\ \mathrm V$ lies below both onsets. The square-law current is $K[2(2.4\ \mathrm V)(1.0\ \mathrm V)-(1.0\ \mathrm V)^2]=3.686\ \mathrm{mA}$. Dividing by $1+1/15$ gives $3.456\ \mathrm{mA}$ with velocity saturation.

| $V_{GS}$ (V) | Square-law onset (V) | Square-law plateau (mA) | Velocity-saturation onset (V) | Velocity-saturation plateau (mA) | Reduction |
|---|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.3896 | 0.1512 | 2.6% |
| 2 | 1.4 | 1.901 | 1.2805 | 1.739 | 8.5% |
| 3 | 2.4 | 5.587 | 2.0690 | 4.817 | 13.8% |

![Drain current at the three gate biases. Solid and dashed curves show the velocity-saturation and square-law models. Filled and open markers locate their respective saturation onsets.](/q/G023/solution-curves.svg)

Each curve starts at zero and reaches its plateau within the 0–3 V sweep. The overdrives are small compared with $V_c$, so the current reductions are modest. This scale comparison is compatible with the local drain field reaching $\mathcal E_c$ at each marked onset.
