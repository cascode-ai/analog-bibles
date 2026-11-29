# Detailed solution - R106

**Approach:** This is a folded-cascode branch: $I_1$ feeds a node $P$, $M_1$ (gate $V_{b2}$) sinks current from $P$, and $M_2$ (gate $V_{b1}$) connects $P$ to the test source. KCL at $P$ gives $I_X = I_{D1} - I_1$, so $I_X$ is controlled by $M_1$'s current, which depends on $V_P$; $M_2$ only sets how $V_P$ follows $V_X$. Follow $V_X$ from high values (cascode saturated) down to 0 V (where $M_2$ conducts in reverse).

### Step 1 — KCL at node $P$

Call the node joining $I_1$, the drain of $M_1$ and $M_2$ node $P$. $I_1$ and the current $I_X$ arriving through $M_2$ flow into $P$, and $M_1$'s drain current flows out:

$$I_1 + I_X = I_{D1} \quad\Longrightarrow\quad I_X = I_{D1} - I_1 .$$

With $V_{GS1} = V_{b2}$ fixed,

$$
I_{D1} =
\begin{cases}
\beta_1\left[(V_{b2} - 0.7)V_P - \tfrac12V_P^2\right], & V_P < V_{b2} - 0.7\ \text{(triode)},\\
I_B = \tfrac12\beta_1(V_{b2} - 0.7)^2, & V_P \ge V_{b2} - 0.7\ \text{(saturation)}.
\end{cases}
$$

Since $I_B > I_1$, a saturated $M_1$ sinks all of $I_1$ plus some extra current from $M_2$.

### Step 2 — Large $V_X$: cascode saturated, a flat plateau

For large $V_X$, $M_2$ is saturated and acts as a cascode (a follower of $V_{b1}$ with its source at $P$). If $M_1$ is also saturated, it sinks $I_B$, of which $I_1$ comes from the current source, so

$$I_X = I_B - I_1 \quad\text{(constant, the folded-cascode current)}.$$

$M_2$ carries this current, so

$$V_P = V_{b1} - V_{TH2}(V_P) - \sqrt{\frac{2(I_B - I_1)}{\beta_2}}, \qquad V_{TH2}(V_P) = 0.7 + 0.45\left(\sqrt{0.9 + V_P} - \sqrt{0.9}\right).$$

This is consistent if $V_P \ge V_{b2} - 0.7$ V ($M_1$ saturated), and $M_2$ is saturated as long as

$$V_X \ge V_{b1} - V_{TH2}(V_P) .$$

If the gate has less headroom, check the forward-saturation equation with $M_1$ in triode instead.

$$
I_{D1}(V_P)-I_1
=\tfrac12\beta_2[V_{b1}-V_P-V_{TH2}(V_P)]^2.
$$

A root with $V_P<V_{b2}-0.7\,\mathrm V$ and positive $M_2$ overdrive gives a lower plateau once $V_X\ge V_{b1}-V_{TH2}(V_P)$. If the overdrive is nonpositive, use cutoff as described in Step 4.

### Step 3 — Forward triode operation and the onset of the plateau

As $V_X$ decreases below $V_{b1}-V_{TH2}(V_P)$, $M_2$ enters triode. While $M_1$ stays saturated, KCL still gives $I_X=I_B-I_1$, so the $M_2$ transition leaves the curve flat.

$M_1$ enters triode when $V_P<V_P^*=V_{b2}-0.7\,\mathrm V$. While $M_2$ still conducts forward, its source is $P$. Let $d=V_X-V_P$ and $U=V_{b1}-V_P-V_{TH2}(V_P)$. Forward triode operation requires $0<d<U$. Substituting both triode currents into the KCL from Step 1 gives the equation for $V_P(V_X)$.

$$
\beta_1\left[(V_{b2}-0.7)V_P-\tfrac12V_P^2\right]
=I_1+\beta_2\left(Ud-\tfrac12d^2\right).
$$

At $V_P=V_P^*$, write $V_{OV2}=V_{b1}-V_P^*-V_{TH2}(V_P^*)$. The current required from $M_2$ is $I_B-I_1$, so $\beta_2(V_{OV2}d-d^2/2)=I_B-I_1$. The root with $0<d\le V_{OV2}$ gives

$$
V_{X,\mathrm{sat1}}=V_P^*+V_{OV2}
-\sqrt{V_{OV2}^2-2(I_B-I_1)/\beta_2}.
$$

This boundary applies when $V_{OV2}\ge\sqrt{2(I_B-I_1)/\beta_2}$ and the resulting $V_X$ lies in the sweep. Equality means the two devices reach saturation together.

To check the join, let $g_1=dI_{D1}/dV_P=\beta_1(V_P^*-V_P)$ in triode. Differentiating the coupled equation gives

$$
\frac{dV_P}{dV_X}
=\frac{\beta_2(U-d)}
{g_1+\beta_2[U+dV_{TH2}'(V_P)]}.
$$

The denominator stays positive at the boundary because $U>0$ and the body-effect threshold increases with $V_P$. Thus $dV_P/dV_X$ stays finite and $dI_X/dV_X=g_1\,dV_P/dV_X\to0$ as $V_P\to V_P^*$ from below. The rising curve meets the flat plateau with a horizontal tangent.

### Step 4 — Zero crossing and reverse triode operation

Define $V_{P0}$ as the triode voltage of $M_1$ at which $I_{D1}=I_1$. From Step 1,

$$
\beta_1\left[(V_{b2}-0.7)V_{P0}-\tfrac12V_{P0}^2\right]=I_1,
\qquad
V_{P0}=V_P^*-\sqrt{(V_P^*)^2-2I_1/\beta_1}.
$$

For $0<I_1<I_B$, this root lies between zero and $V_P^*$. If $V_{b1}>V_{P0}+V_{TH2}(V_{P0})$, $M_2$ is on at zero current, which requires $V_X=V_P=V_{P0}$. The forward double-triode interval of Step 3 is then $V_{P0}<V_X<V_{X,\mathrm{sat1}}$ when $M_1$ reaches saturation first.

For $0\le V_X<V_{P0}$ under the same gate-bias condition, $M_2$ conducts from $P$ to $X$. This gives $V_X<V_P$ and $I_X<0$. By KCL and the increasing triode current of $M_1$, $V_P<V_{P0}$. The increasing body-effect threshold then gives

$$
V_P<V_{P0}<V_{b1}-V_{TH2}(V_{P0})<V_{b1}-V_{TH2}(V_X).
$$

Hence $V_P-V_X<V_{b1}-V_X-V_{TH2}(V_X)$, which verifies reverse triode throughout this interval. Since $X$ is now the source, use $V_{SB2}=V_X$. The two devices share $I_1$ according to

$$
I_1=I_{D1}(V_P)+\beta_2\left[
(V_{b1}-V_X-V_{TH2}(V_X))(V_P-V_X)-\tfrac12(V_P-V_X)^2
\right].
$$

Solve for $V_P$ in $(V_X,V_{P0})$ and use $I_X=I_{D1}(V_P)-I_1$. At $V_X=0$, both sources are at ground and the threshold in the reverse term reduces to $0.7$ V. For a lower gate bias, check cutoff explicitly. Where $V_{b1}\le s+V_{TH2}(s)$ with $s=\min(V_X,V_{P0})$, $M_2$ is off and $V_P=V_{P0}$ gives $I_X=0$.

### Step 5 — A numerical example

For illustration take $V_{b2} = 1.0$ V, $\beta_1 = 4\ \mathrm{mA/V^2}$, $I_1 = 0.1$ mA, $V_{b1} = 1.8$ V, $\beta_2 = 2\ \mathrm{mA/V^2}$:

$$
\begin{aligned}
I_B &= \tfrac12(4\ \mathrm{mA/V^2})(0.3\ \mathrm{V})^2 = 0.18\ \mathrm{mA} > I_1,\qquad I_B - I_1 = 0.08\ \mathrm{mA},\\
\sqrt{2(I_B - I_1)/\beta_2} &= \sqrt{0.08}\ \mathrm{V} = 0.283\ \mathrm{V},\quad V_P + V_{TH2}(V_P) = 1.8 - 0.283 = 1.517\ \mathrm{V}\Rightarrow V_P = 0.679\ \mathrm{V},\\
V_{TH2} &= 0.838\ \mathrm{V};\quad M_2\ \text{saturated for } V_X \ge 1.8 - 0.838 = 0.962\ \mathrm{V}.
\end{aligned}
$$

The plateau solution from Step 2 has $V_P=0.679$ V, above the $M_1$ saturation boundary $V_P^*=0.300$ V. At that boundary $V_{TH2}(V_P^*)=0.766$ V, so $V_{OV2}=1.8-0.300-0.766=0.734$ V. Using the Step 3 root gives

$$V_{X,\mathrm{sat1}}\approx
0.300\,\mathrm V+0.734\,\mathrm V-
\sqrt{(0.734\,\mathrm V)^2-\frac{2(0.080\,\mathrm{mA})}{2\,\mathrm{mA/V^2}}}
=0.357\,\mathrm V.$$

From Step 4, $V_{P0}=0.300\,\mathrm V-\sqrt{(0.300\,\mathrm V)^2-2(0.100\,\mathrm{mA})/(4\,\mathrm{mA/V^2})}=0.100$ V. Since $V_{P0}+V_{TH2}(V_{P0})=0.823$ V is below $V_{b1}=1.8$ V, this is the zero crossing on the $V_X$ axis.

At $V_X=0$, the reverse-triode equation gives $3V_P^2-3.4V_P+0.1=0$ with $V_P$ in volts and currents in mA. The root within $0<V_P<0.100$ V is $V_P=0.03022$ V. Step 1 then gives $I_{D1}=0.03443$ mA and $I_X=-0.06557$ mA.

At $V_X=0.200$ V, the forward-triode equation gives $V_P=0.17277$ V and $d=0.02723$ V. This is consistent with $V_P<0.300$ V and $0<d<U\approx0.888$ V. Substituting $V_P$ into the Step 1 current gives $I_{D1}=0.14762$ mA and $I_X=0.04762$ mA.

| $V_X$ (V) | $V_P$ (V) | $M_1$ | $M_2$ | $I_{D1}$ (mA) | $I_X$ (mA) |
|---|---|---|---|---|---|
| 0 | 0.030 | triode | triode (reverse) | 0.034 | −0.066 |
| 0.05 | 0.065 | triode | triode (reverse) | 0.069 | −0.031 |
| 0.1 | 0.100 | triode | no current | 0.100 | 0 |
| 0.2 | 0.173 | triode | triode | 0.148 | 0.048 |
| 0.3 | 0.251 | triode | triode | 0.175 | 0.075 |
| 0.357 | 0.300 | → sat | triode | 0.180 | 0.080 |
| 0.962 | 0.679 | sat | → sat | 0.180 | 0.080 |
| 3.0 | 0.679 | sat | sat | 0.180 | 0.080 |

![Illustrative I_X versus V_X curve](/q/R106/solution-r106.svg)

### Result

$$I_X = I_{D1} - I_1$$

For the illustrated bias, $I_X$ rises from a negative value through $V_X=V_{P0}$ and meets $I_B-I_1$ tangentially at $V_{X,\mathrm{sat1}}$. The later transition of $M_2$ into saturation leaves the plateau flat. If $M_2$ saturates first with $M_1$ in triode, use the lower plateau from Step 2.

**Common mistake:** Writing $I_X = I_{D1} + I_1$, or taking the plateau as $I_B$ or $I_1$. The current source *feeds* $P$, so $M_1$ takes $I_1$ from it and only the remainder, $I_B - I_1$, from the test source.

**Common mistake:** Placing a kink where $M_2$ saturates. While $M_1$ is saturated its current is $I_B$ regardless of $V_P$, so $I_X$ is already flat.

**Common mistake:** Stopping the curve at $I_X = 0$, or assuming $M_2$ cannot conduct for low $V_X$. When $V_X < V_P$, the $X$ terminal becomes $M_2$'s source, and the part of $I_1$ that $M_1$ cannot sink flows out through $M_2$, giving negative $I_X$.

