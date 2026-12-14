# Detailed solution - G025

### 1. Integrate the low-field branch

The given biases describe an NMOS. With $V_{SB}=0$, take $V_t=V_{t0}=0.6\ \mathrm V$. Define $V_{ov}=V_{GS}-V_t$, $K=(k'/2)(W/L)$ and $V_c=\mathcal E_cL$. Let $y$ measure distance from the source and $V(y)$ be the channel potential relative to it. In the gradual-channel approximation the inversion charge magnitude per unit length is $Q(y)=WC_{ox}[V_{ov}-V(y)]$, where $C_{ox}$ is oxide capacitance per unit area. The longitudinal field magnitude is $\mathcal E=dV/dy$.

Use Gray's chapter model with mobility $\mu_n$ and $k'=\mu_nC_{ox}$:

$$
v_d(\mathcal E)=
\begin{cases}
\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c), & 0\le\mathcal E\le\mathcal E_c,\\
v_{scl}=\mu_n\mathcal E_c/2, & \mathcal E\ge\mathcal E_c.
\end{cases}
$$

The two expressions agree at $\mathcal E_c$. Substitute the first into the constant current $I_D=Q(y)v_d(y)$. After rearranging and integrating from the source $(y,V)=(0,0)$ to the drain $(L,V_{DS})$,

$$
I_D\left(1+\frac{\mathcal E}{\mathcal E_c}\right)
 = k'W[V_{ov}-V(y)]\mathcal E
\quad\Longrightarrow\quad
I_D\left(L+\frac{V_{DS}}{\mathcal E_c}\right)=k'W\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right).
$$

Thus $I_D=K(2V_{ov}V_{DS}-V_{DS}^2)/(1+V_{DS}/V_c)$ while the whole channel is on the low-field branch.

### 2. Find the onset and compare the branches

At fixed current the inversion charge decreases toward the drain, so the field is highest there on the low-field branch. The onset $v_a=V_{DS(act)}$ occurs when the drain field reaches $\mathcal E_c$. Evaluating the local current at the drain gives $I_{D(act)}=WC_{ox}(V_{ov}-v_a)v_{scl}=KV_c(V_{ov}-v_a)$. Equate this to the integrated current at $V_{DS}=v_a$. Multiplying by $1+v_a/V_c$ and dividing by $K$ gives $2V_{ov}v_a-v_a^2=(V_c+v_a)(V_{ov}-v_a)$. Solving and substituting back,

$$
v_a=\frac{V_{ov}V_c}{V_{ov}+V_c},\qquad
I_{D(act)}=\frac{KV_{ov}^2}{1+V_{ov}/V_c}.
$$

This onset lies between zero and $V_{ov}$ at each gate bias. With $\lambda=0$ the current stays at $I_{D(act)}$ for $V_{DS}\ge v_a$. The rising branch is concave down, with second derivative $-2K(1+2V_{ov}/V_c)/(1+V_{DS}/V_c)^3$. Its slope just before $v_a$ is $KV_{ov}^2/(V_c+2V_{ov})>0$, and the plateau slope is zero. The current is continuous with a corner.

Without velocity saturation, the rising branch is $I_D=K(2V_{ov}V_{DS}-V_{DS}^2)$. It reaches $KV_{ov}^2$ at $V_{DS}=V_{ov}$, where its slope $2K(V_{ov}-V_{DS})$ reaches zero and joins the plateau tangentially.

### 3. Evaluate and sketch the curves

The aspect ratio is $W/L=10$, so the common parameters are

$$
K=\tfrac12(194\ \mu\mathrm{A/V^2})(10)=0.970\ \mathrm{mA/V^2},\qquad
V_c=(1.5\times10^6\ \mathrm{V/m})(0.5\times10^{-6}\ \mathrm m)=0.750\ \mathrm V.
$$

At $V_{GS}=3\ \mathrm V$, the overdrive is $2.4\ \mathrm V$. Substitution gives

$$
v_a = \frac{(2.4\ \mathrm V)(0.750\ \mathrm V)}{(2.4+0.750)\ \mathrm V}=0.5714\ \mathrm V,\qquad
I_{D(act)}=\frac{(0.970\ \mathrm{mA/V^2})(2.4\ \mathrm V)^2}{1+2.4/0.750}=1.3303\ \mathrm{mA}.
$$

At this gate voltage and $V_{DS}=0.25\ \mathrm V$, both models are on their rising branches. The square-law current is $K[2(2.4\ \mathrm V)(0.25\ \mathrm V)-(0.25\ \mathrm V)^2]=1.1034\ \mathrm{mA}$. Dividing by $1+0.25/0.750$ gives 0.8275 mA with velocity saturation. At $V_{DS}=1.0\ \mathrm V$, the square-law curve gives 3.686 mA on its rising branch. The velocity-saturation curve is on its 1.3303 mA plateau.

| $V_{GS}$ (V) | Square-law onset (V) | Square-law plateau (mA) | Velocity-saturation onset (V) | Velocity-saturation plateau (mA) | Reduction |
|---|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.2609 | 0.1012 | 34.8% |
| 2 | 1.4 | 1.901 | 0.4884 | 0.6632 | 65.1% |
| 3 | 2.4 | 5.587 | 0.5714 | 1.33 | 76.2% |

All six curves start at the origin and all six onsets are inside the $0$–$3\ \mathrm V$ sweep.

![Drain current versus drain–source voltage at three gate biases. Solid curves include velocity saturation. Circles mark the saturation onsets.](/q/G025/solution-curves.svg)

Successive 1 V gate steps raise the plateau current by 0.562 and 0.667 mA with velocity saturation, compared with 1.75 and 3.69 mA for the square law. At large overdrive, $I_{D(act)}\sim KV_cV_{ov}=WC_{ox}v_{scl}V_{ov}$, so the dependence approaches a linear one.
