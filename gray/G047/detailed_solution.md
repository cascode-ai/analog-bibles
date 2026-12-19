# Detailed solution - G047

### 1. Write the current in terms of channel potential

In Fig. 1, the lower transistor $M_1$ has length $L_1$, and the upper transistor $M_2$ has length $L_2$. Their gates are tied at $V_G$. Let $V_S$ and $V_D$ be the lower and upper terminal potentials, respectively, and let $V_X$ be the junction of the drain of $M_1$ and the source of $M_2$. Use the NMOS convention $V_D\ge V_S$, with all potentials referred to the same ground. The goal is to eliminate $V_X$ from the DC current equations.

For a long-channel device of width $W$ and length $L$, the gradual-channel model gives the drain current in the inverted portion of the channel as

$$
I_D=k'W[V_G-V_t-V(y)]\frac{dV}{dy},\qquad k'=\mu_n C_{\mathrm{ox}}.
$$

Here $y$ is distance along the channel from source to drain, $V(y)$ is the local channel potential, $V_t$ is the threshold voltage, $\mu_n$ is the electron mobility, and $C_{\mathrm{ox}}$ is the gate oxide capacitance per unit area. Ignoring body effect makes $V_t$ common to both transistors even though their source potentials differ.

To integrate this equation, let $a$ and $b\ge a$ be a device's source and drain potentials. If $a\ge V_G-V_t$, the device is in cutoff and the model gives zero current. If $a<V_G-V_t$ and $b<V_G-V_t$, the inverted channel extends to the drain and the device is in triode. Once $b\ge V_G-V_t$, the device is saturated. The channel potential for the current calculation then ends at $V_G-V_t$, where the inversion charge goes to zero. With channel-length modulation neglected, use the full $L$ in the current prefactor even after pinch-off. These rules give the single expression

$$
I_D L=k'W\int_a^b g(V)\,dV,\qquad
g(V)=\max(V_G-V_t-V,0).
$$

### 2. Add the two current equations

A positive series current requires a positive voltage drop across each channel, so $V_S<V_X<V_D$. It also requires $M_2$ to be on, which means $V_X<V_G-V_t$. This places the drain of $M_1$ below the pinch-off potential and ensures that $M_1$ is in triode during conduction.

There is no external current path at the junction, so the two drain currents have the same magnitude $I_D$. Using the model from Step 1 on the two adjoining potential intervals gives

$$
I_D L_1=k'W\int_{V_S}^{V_X}g(V)\,dV,\qquad
I_D L_2=k'W\int_{V_X}^{V_D}g(V)\,dV.
$$

Both devices have the same $V_G$, $V_t$, $k'$ and $W$, so the integrands and coefficients are identical. Adding the equations removes $V_X$.

$$
I_D=\frac{k'W}{L_1+L_2}\int_{V_S}^{V_D}g(V)\,dV .
$$

This is the current equation for one transistor of width $W$ and channel length $L_1+L_2$ with the same external terminal voltages.

### 3. Evaluate and check the operating regions

Define the external overdrive $V_{\mathrm{ov}}=V_G-V_S-V_t$ and the external drain-to-source voltage $V_{DS}=V_D-V_S$.

If $V_{\mathrm{ov}}\le 0$, a positive series current is impossible because $M_1$ would be in cutoff. The equivalent device also gives zero current because $g(V)=0$ over the entire external integration interval. If $V_{DS}=0$, the voltage drops of two conducting channels cannot sum to zero, and the current is zero in both the stack and the equivalent device.

For $0<V_{DS}<V_{\mathrm{ov}}$, the external drain potential is below $V_G-V_t$, so the integral uses $g(V)=V_G-V_t-V$ throughout. Substituting $v=V-V_S$, where $v$ is the local potential measured from the lower terminal, gives

$$
I_D=\frac{k'W}{L_1+L_2}\int_0^{V_{DS}}(V_{\mathrm{ov}}-v)\,dv
=\frac{k'W}{L_1+L_2}
\left(V_{\mathrm{ov}}V_{DS}-\frac{V_{DS}^2}{2}\right).
$$

The integral from $V_S$ up to a point in $[V_S,V_D]$ increases strictly with its upper limit. By the $M_1$ equation it must reach the fraction $L_1/(L_1+L_2)$ of the total at $V_X$. This places $V_X$ strictly between the two terminals. Both drain potentials are below $V_G-V_t$, so both transistors are indeed in triode.

For $V_{\mathrm{ov}}>0$ and $V_{DS}\ge V_{\mathrm{ov}}$, the external drain potential reaches or exceeds $V_G-V_t$. The equivalent integral then has the same value as the triode integral evaluated at $V_{DS}=V_{\mathrm{ov}}$, giving $V_{\mathrm{ov}}^2/2$ for the integral. To check the internal bias, let $u=V_G-V_X-V_t$ be the overdrive of $M_2$. For $M_1$ in triode and $M_2$ in saturation, the two current equations become

$$
\begin{aligned}
I_D
&=\frac{k'W}{L_1}\left[V_{\mathrm{ov}}(V_X-V_S)
-\frac{(V_X-V_S)^2}{2}\right]
=\frac{k'W}{2L_1}(V_{\mathrm{ov}}^2-u^2),\\
I_D&=\frac{k'W}{2L_2}u^2 .
\end{aligned}
$$

The first line uses $V_X-V_S=V_{\mathrm{ov}}-u$. Multiplying each equation by its channel length and adding cancels $u^2$. Using the $M_2$ equation to recover $u$ then gives

$$
I_D=\frac{k'W}{2(L_1+L_2)}V_{\mathrm{ov}}^2,\qquad
u=V_{\mathrm{ov}}\sqrt{\frac{L_2}{L_1+L_2}}.
$$

For positive $L_1$ and $L_2$, $0<u<V_{\mathrm{ov}}$, so $V_S<V_X<V_G-V_t$. This verifies the triode condition for $M_1$. Also, $V_D\ge V_G-V_t$ implies $V_D-V_X\ge u$, which verifies the saturation condition for $M_2$, including the boundary. At that boundary the triode and saturation expressions give the same current.
