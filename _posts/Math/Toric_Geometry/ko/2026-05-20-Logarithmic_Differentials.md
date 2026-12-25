---
title: "토릭 다양체 위의 로그 미분형식"
description: "토릭 다양체 위에서 경계를 따라 로그 극점을 허용하는 로그 미분형식을 다루며, 캐릭터 격자를 통한 완전한 자명화로부터 canonical class 공식과 표준 부피 형식을 유도한다."
excerpt: "Canonical class의 fan 공식과 Poincaré residue"

categories: [Math / Toric Geometry]
permalink: /ko/math/toric_geometry/logarithmic_differentials
sidebar:
    nav: "toric_geometry-ko"

date: 2026-05-20
weight: 6

published: false

---

우리는 [§토릭 다양체의 정의, ⁋정의 3](/ko/math/toric_geometry/toric_varieties#def3){: data-lid="cshxq" }에서 fan $\Sigma$로부터 toric variety $X_\Sigma$를 구성하였고, [§토러스 인자와 선다발, ⁋정의 1](/ko/math/toric_geometry/toric_divisors#def1){: data-lid="58dvx" }에서 각 ray $\rho \in \Sigma(1)$에 torus-invariant prime divisor $D_\rho$를 대응시켰다. 그 합 $D = \sum_{\rho \in \Sigma(1)} D_\rho$는 정확히 $X_\Sigma \setminus T_N$의 boundary를 이루며, [\[대수다양체\] §표준선다발](/ko/math/algebraic_varieties/canonical_bundle){: data-lid="g3w28" }에서 보았듯 algebraic variety의 differential geometry는 본질적으로 cotangent sheaf $\Omega^1_X$가 결정한다.

이번 글에서 우리는 toric variety $X_\Sigma$ 위에서 $\Omega^1_{X_\Sigma}$ 자체보다는 *boundary $D$를 따라 logarithmic pole을 허용한* 변형 $\Omega^1_{X_\Sigma}(\log D)$를 다룬다. 이는 일반적인 toric variety에서 $\Omega^1_{X_\Sigma}$ 자체는 fan으로부터 깨끗한 묘사를 갖지 않는 반면, $\Omega^1_{X_\Sigma}(\log D)$는 character lattice $M$의 원소들로 완전히 trivialize된다는 놀라운 사실 때문이며, 이 trivialization으로부터 canonical class의 fan-theoretic 공식과 anticanonical hypersurface 위의 표준 volume form이 함께 얻어진다.

## Algebraic torus 위의 invariant differential form

먼저 toric variety $X_\Sigma$가 open dense subset으로 포함하는 algebraic torus $T_N = N \otimes_\mathbb{Z} \mathbb{C}^\ast$ 위에서 자연스럽게 등장하는 differential form들을 살펴본다. ([§아핀 토릭 다양체, ⁋명제 11](/ko/math/toric_geometry/affine_toric_varieties#prop11){: data-lid="g2fmy" }) $T_N \cong (\mathbb{C}^\ast)^n$이므로 ($n = \rank N$), $N$의 임의의 $\mathbb{Z}$-기저 $e_1, \ldots, e_n$을 잡으면 coordinate $\x_i \in \mathbb{C}^\ast$들이 $T_N$의 좌표가 된다.

$T_N$ 위에서는 $\x_i \neq 0$이므로 $\dd{\x_i}/\x_i$가 well-defined holomorphic 1-form이다. 이는 affine coordinate $\dd{\x_i}$와 달리 torus action에 대해 invariant라는 결정적인 성질을 가진다. 구체적으로 $t \in T_N$의 action $\x_i \mapsto t_i \x_i$ 하에서

$$t^\ast\left(\frac{\dd{\x_i}}{\x_i}\right) = \frac{\dd{(t_i \x_i)}}{t_i \x_i} = \frac{t_i \dd{\x_i}}{t_i \x_i} = \frac{\dd{\x_i}}{\x_i}$$

이므로, 형식적으로 $d\log \x_i$로 적을 수 있는 이 1-form은 *multiplicative* coordinate system $T_N$에 가장 자연스럽게 적응한 differential form이다.

이를 lattice의 언어로 일반화하기 위해, 각 character $\rchi^m: T_N \rightarrow \mathbb{C}^\ast$ ($m \in M$)에 대해 logarithmic differential

$$d\log(\rchi^m) := \frac{d\rchi^m}{\rchi^m}$$

을 생각하자. 여기서 $\rchi^m$은 $T_N$ 위 어디에서나 영이 아니므로 위 표현은 well-defined holomorphic 1-form을 정의한다. $\rchi^{m+m'} = \rchi^m \rchi^{m'}$로부터 자동적으로

$$d\log(\rchi^{m+m'}) = d\log(\rchi^m) + d\log(\rchi^{m'})$$

이 성립하므로 대응 $m \mapsto d\log(\rchi^m)$은 $\mathbb{Z}$-linear이다. 이를 다음 정의로 정리한다.

::: 정의 1
각 $m \in M$에 대해, $T_N$ 위의 *logarithmic differential<sub>로그 미분형식</sub>* $d\log(\rchi^m)$을

$$d\log(\rchi^m) = \frac{d\rchi^m}{\rchi^m} \in \Omega^1(T_N)$$

로 정의한다.
:::

이로부터 자연스러운 $\mathbb{C}$-linear map

$$\Psi: M_\mathbb{C} = M \otimes_\mathbb{Z} \mathbb{C} \rightarrow \Omega^1(T_N); \qquad m \otimes 1 \mapsto d\log(\rchi^m)$$

이 정의된다. 우리의 첫 결과는 이 map이 정확히 $T_N$-invariant 1-form의 공간 위로 isomorphism이라는 것이다.

::: 명제 2
$\Psi$는 $T_N$-invariant global 1-form의 공간 $\Omega^1(T_N)^{T_N}$ 위로의 $\mathbb{C}$-벡터공간 isomorphism

$$\Psi: M_\mathbb{C} \xrightarrow{\ \sim\ } \Omega^1(T_N)^{T_N}$$

을 정의한다. 특히 $\Omega^1(T_N)^{T_N}$은 $n$차원이며, $N$의 $\mathbb{Z}$-기저 $e_1, \ldots, e_n$의 dual $e_1^\ast, \ldots, e_n^\ast \in M$에 대해 $\{d\log \x_i\}_{i=1}^n = \{d\log(\rchi^{e_i^\ast})\}_{i=1}^n$이 그 기저를 이룬다.
:::
::: 증명
$N$의 기저 $e_1, \ldots, e_n$과 dual basis $e_1^\ast, \ldots, e_n^\ast \in M$을 고정하면, $\rchi^{e_i^\ast} = \x_i$가 $T_N$의 좌표 함수이다. 위에서 $d\log \x_i$가 $T_N$-invariant임을 보였으므로 $\Psi$의 image는 $\Omega^1(T_N)^{T_N}$에 포함된다.

역으로 임의의 1-form $\omega \in \Omega^1(T_N)$은 좌표 $\x_1, \ldots, \x_n$에 대해

$$\omega = \sum_{i=1}^n f_i(\x) \dd{\x_i} = \sum_{i=1}^n (\x_i f_i(\x)) d\log \x_i$$

의 꼴로 유일하게 표현된다. $T_N$-invariance를 strong한 조건으로 풀어쓰면 모든 $t \in T_N$에 대해 $t^\ast \omega = \omega$이어야 하고, $t^\ast(d\log \x_i) = d\log \x_i$이므로 각 계수 $\x_i f_i(\x)$가 $T_N$-invariant function이어야 한다. 그런데 [§아핀 토릭 다양체, ⁋명제 10](/ko/math/toric_geometry/affine_toric_varieties#prop10){: data-lid="m2npj" }의 $t \cdot \rchi^u = \rchi^u(t) \rchi^u$로부터 $T_N$ 위의 invariant regular function은 상수뿐이므로 $\x_i f_i(\x) = c_i \in \mathbb{C}$이고, 따라서

$$\omega = \sum_{i=1}^n c_i d\log \x_i = \Psi\left(\sum_{i=1}^n c_i e_i^\ast\right)$$

가 되어 $\omega$가 $\Psi$의 image에 들어간다. $\Psi$의 단사성은 $\{d\log \x_i\}$가 $\mathcal{O}(T_N)$-module로서의 $\Omega^1(T_N)$의 free basis이므로 자명하다.
:::

위 명제는 단순히 차원만 맞춰주는 것이 아니라, $T_N$-invariant 1-form들이 정확히 $d\log(\rchi^m)$ ($m\in M$)들의 $\mathbb{C}$-linear combination임을 알려준다. 따라서 $T_N$ 위에서 고려할 가장 자연스러운 top form은 $M$의 임의의 $\mathbb{Z}$-기저 $m_1, \ldots, m_n$에 대해

$$\omega_{T_N} := d\log(\rchi^{m_1}) \wedge \cdots \wedge d\log(\rchi^{m_n}) \in \Omega^n(T_N)^{T_N}$$

으로 주어지며, $M$의 기저를 바꾸면 $\omega_{T_N}$이 $\GL_n(\mathbb{Z})$의 determinant인 $\pm 1$배만큼만 변하므로 부호 차이를 제외하면 canonical하다.

::: 예시 3
$T_N = \mathbb{C}^\ast$ ($n=1$)의 경우, $M = \mathbb{Z}$이며 $M$의 generator $1 \in M$에 대해 $\rchi^1 = \x$이다. 따라서 $\omega_{T_N} = \dd{\x}/\x$이며, $\mathbb{C}^\ast$의 de Rham cohomology가 $H^\bullet(\mathbb{C}^\ast) = \mathbb{C} \oplus \mathbb{C}[\dd{\x}/\x]$로 이 한 형식에 의해 생성된다는 사실 또한 이로부터 자연스럽다.
:::

::: 예시 4
$T_N = (\mathbb{C}^\ast)^2$의 경우 standard basis $\{e_1^\ast, e_2^\ast\} \subseteq M$에 대해 $\rchi^{e_1^\ast} = \x$, $\rchi^{e_2^\ast} = \y$이며

$$\omega_{T_N} = \frac{\dd{\x}}{\x} \wedge \frac{\dd{\y}}{\y}$$

이다. 만일 대신 기저를 $\{e_1^\ast + e_2^\ast,\ e_2^\ast\}$로 바꾸면 $\rchi^{e_1^\ast + e_2^\ast} = \x\y$이고

$$\frac{\dd{(\x\y)}}{\x\y} \wedge \frac{\dd{\y}}{\y} = \left(\frac{\dd{\x}}{\x} + \frac{\dd{\y}}{\y}\right) \wedge \frac{\dd{\y}}{\y} = \frac{\dd{\x}}{\x} \wedge \frac{\dd{\y}}{\y}$$

가 되어 정확히 동일한 top form이 얻어지는 것을 확인할 수 있다. 이러한 기저 무관성이 곧 $\omega_{T_N}$의 canonical성이다.
:::

## Toric 다양체로의 확장과 로그 극

지금까지의 form들은 $T_N$ 위에서만 정의되었다. 우리는 이를 toric variety $X_\Sigma$ 전체로 확장하고자 하는데, character $\rchi^m$은 $X_\Sigma$ 위에서 *rational* function일 뿐이므로 ([§토러스 인자와 선다발, ⁋명제 3](/ko/math/toric_geometry/toric_divisors#prop3){: data-lid="gykuy" }) $d\log \rchi^m = d\rchi^m / \rchi^m$ 또한 일반적으로는 boundary $D_\rho$를 따라 pole을 가지는 rational form이 된다. 다행히 character의 logarithmic differential의 pole은 *가장 약한* 종류, 즉 logarithmic pole에 한정되며, 이러한 form 전체를 모은 sheaf가 fan으로부터 깔끔하게 기술된다.

::: 정의 5
Smooth variety $X$ 위의 reduced effective divisor $D \subseteq X$가 *simple normal crossing divisor<sub>단순 정규교차 인자</sub>* (이하 *SNC divisor*)라는 것은, $D$의 각 irreducible component가 smooth이고, 각 점 $p \in X$ 주위에서 적당한 local coordinate $z_1, \ldots, z_n$을 잡았을 때 $D$의 local equation이 $z_1 \cdots z_k = 0$ ($0 \le k \le n$; $k = 0$인 경우 $D$가 $p$를 지나지 않음)의 형태로 표현되는 것을 말한다. 직관적으로, $D$를 이루는 component들이 각각 smooth이고 좌표평면처럼 transversally 만나는 경우이다.
:::

먼저 임의의 smooth variety와 SNC divisor에 대해 logarithmic pole만 허용한 form들의 sheaf를 정의한 뒤 (Saito-Deligne의 표준 정의), 이를 toric variety의 toric boundary에 적용한다.

::: 정의 6
Smooth variety $X$와 [정의 5](#def5){: data-lid="4zjhw" }의 SNC divisor $D \subseteq X$의 쌍 $(X, D)$에 대해, *logarithmic cotangent sheaf<sub>로그 코탄젠트 층</sub>* $\Omega^1_X(\log D)$는 $D$ 바깥에서 holomorphic이며 $\omega$와 $\dd{\omega}$가 모두 $D$를 따라 1차 이하의 극만 갖는 rational 1-form $\omega$들로 이루어진 $\mathcal{O}_X$-module subsheaf이다. 추상적으로 affine open $U \subseteq X$에 대해

$$\Omega^1_X(\log D)(U) = \{\omega \in \Omega^1_{\mathbb{C}(X)/\mathbb{C}} \mid \omega \text{와 } \dd{\omega} \text{가 } U \text{ 위에서 } D\text{를 따라 1차 이하의 극을 가짐}\}$$

으로 주어진다. 국소적으로 $D = \{z_1 \cdots z_k = 0\}$이면 $\Omega^1_X(\log D)$는

$$\frac{\dd{z_1}}{z_1}, \ldots, \frac{\dd{z_k}}{z_k}, \dd{z_{k+1}}, \ldots, \dd{z_n}$$

으로 자유롭게 생성되는 free $\mathcal{O}_X$-module이다. 더 높은 degree의 logarithmic form sheaf는 외적으로 $\Omega^p_X(\log D) := \bigwedge^p \Omega^1_X(\log D)$로 정의한다.
:::

정의에서 국소적인 기술은 다음과 같이 확인할 수 있다. $z=z_1\cdots z_k$라 하고, $D$를 따라 1차 이하의 극을 갖는 $\omega$를 $\omega=\eta/z$, $\eta=\sum_jh_j\dd{z_j}$로 적자. 그럼

$$z\dd{\omega}=\dd{\eta}-\frac{\dd{z}}{z}\wedge\eta=\dd{\eta}-\sum_{i=1}^k\frac{\dd{z_i}}{z_i}\wedge\eta$$

이므로, $\dd{\omega}$가 1차 이하의 극을 갖는 것은 $\sum_{i\leq k}(\dd{z_i}/z_i)\wedge\eta$가 극을 갖지 않는 것과 같다. $i\leq k$라 하자. $j>k$이면 이 form의 $\dd{z_i}\wedge\dd{z_j}$의 계수는 $h_j/z_i$이고, $j\leq k$이고 $j\neq i$이면 $h_j/z_i-h_i/z_j$이다. 어느 경우이든 이들이 극을 갖지 않으려면 $j\neq i$인 모든 $h_j$가 $z_i$로 나누어떨어져야 한다. 따라서 $j\leq k$이면 $h_j$는 $z/z_j$로, $j>k$이면 $h_j$는 $z$로 나누어떨어지고, $\omega$는 $\dd{z_j}/z_j$ ($j\leq k$)와 $\dd{z_j}$ ($j>k$)의 $\mathcal{O}_X$-linear combination이다. 거꾸로 이러한 $\omega$가 조건을 만족하는 것은 $\dd{(\dd{z_j}/z_j)}=0$에서 나온다. 

[§아핀 토릭 다양체, ⁋명제 9](/ko/math/toric_geometry/affine_toric_varieties#prop9){: data-lid="eaxcr" }에서 보았듯 smooth toric variety $X_\Sigma$의 affine chart $U_\sigma$는 적당한 좌표에서 $\mathbb{C}^k \times (\mathbb{C}^\ast)^{n-k}$이고 boundary는 좌표 hyperplane $\{\x_1 = 0\}, \ldots, \{\x_k = 0\}$의 합이므로, smooth toric variety의 toric boundary는 자동으로 [정의 5](#def5){: data-lid="502nu" }의 SNC divisor이며 [정의 6](#def6){: data-lid="ur6nk" }의 logarithmic cotangent sheaf $\Omega^p_{X_\Sigma}(\log D)$가 잘 정의된다.

::: 정의 7
Toric variety $X_\Sigma$의 *toric boundary<sub>토릭 경계</sub>* $D \subseteq X_\Sigma$를

$$D = X_\Sigma \setminus T_N = \sum_{\rho \in \Sigma(1)} D_\rho$$

로 정의한다 (reduced divisor로 본다).
:::

$\Omega^1_{X_\Sigma}$ 자체는 일반적인 toric variety에 대해 trivial bundle이 *아니지만*, $\log D$ twist를 가하면 놀랍게도 항상 trivial이 된다는 것이 다음 결과의 핵심이다.

::: 명제 8
Smooth toric variety $X_\Sigma$에 대해 자연스러운 isomorphism

$$\Omega^1_{X_\Sigma}(\log D) \cong M \otimes_\mathbb{Z} \mathcal{O}_{X_\Sigma}$$

이 존재한다. 더 구체적으로, character lattice $M$의 원소 $m \in M$을 logarithmic differential $d\log(\rchi^m) = d\rchi^m / \rchi^m$에 대응시키는 map이 위 isomorphism을 정의한다.
:::
::: 증명
먼저 각 $m \in M$에 대해 $d\log(\rchi^m)$이 $X_\Sigma$ 위의 global section of $\Omega^1_{X_\Sigma}(\log D)$임을 보인다. 이는 local에서 확인하면 충분하다. Smooth cone $\sigma \in \Sigma$에 대해 [§아핀 토릭 다양체, ⁋명제 9](/ko/math/toric_geometry/affine_toric_varieties#prop9){: data-lid="ez0pl" }에 의해 $U_\sigma \cong \mathbb{C}^k \times (\mathbb{C}^\ast)^{n-k}$이고, $\sigma$의 ray들의 primitive generator $v_1, \ldots, v_k$를 $N$의 기저의 일부로 잡아 dual basis $\{v_1^\ast, \ldots, v_n^\ast\} \subseteq M$을 만들면 $U_\sigma$의 좌표가 $\x_i = \rchi^{v_i^\ast}$ ($i=1, \ldots, n$)로 주어지며 여기서 $\x_1, \ldots, \x_k$는 $\mathbb{C}$-값 좌표, $\x_{k+1}, \ldots, \x_n$는 $\mathbb{C}^\ast$-값 좌표이다. Boundary $D \cap U_\sigma$는 $\{\x_1 \x_2 \cdots \x_k = 0\}$이며 simple normal crossing이다. 임의의 $m = \sum_i a_i v_i^\ast \in M$에 대해

$$d\log(\rchi^m) = d\log\left(\prod_i \x_i^{a_i}\right) = \sum_{i=1}^n a_i \frac{\dd{\x_i}}{\x_i}$$

이며 $\dd{\x_i}/\x_i$는 $\x_i = 0$을 따라 정확히 1차 pole을 갖는 logarithmic form이다 ($i \le k$인 경우). $i > k$인 경우에는 $\x_i \in \mathcal{O}_{U_\sigma}^\ast$이므로 $\dd{\x_i}/\x_i$는 $U_\sigma$ 위에서 regular하다. 따라서 $d\log(\rchi^m) \in \Omega^1(\log D)(U_\sigma)$.

이로부터 자연스러운 $\mathcal{O}_{X_\Sigma}$-module map

$$\Phi: M \otimes_\mathbb{Z} \mathcal{O}_{X_\Sigma} \rightarrow \Omega^1_{X_\Sigma}(\log D); \qquad m \otimes 1 \mapsto d\log(\rchi^m)$$

이 얻어진다. 이것이 isomorphism인 것은 각 $U_\sigma$ 위에서 확인하면 되는데, 위의 좌표에서 $U_\sigma$ 위의 $\Omega^1(\log D)$의 $\mathcal{O}_{U_\sigma}$-module 기저는 정확히 $\{\dd{\x_i}/\x_i\}_{i=1}^k \cup \{\dd{\x_j}\}_{j=k+1}^n$이며 ($\x_j$가 invertible이므로 $\dd{\x_j}$와 $\dd{\x_j}/\x_j$는 $\mathcal{O}_{U_\sigma}^\ast$ 배만큼 차이가 나며 같은 free module을 span한다), 이는 $\{d\log \rchi^{v_i^\ast}\}_{i=1}^n$과 동일하다. 따라서 $\Phi$는 각 affine chart 위에서 free $\mathcal{O}_{U_\sigma}$-module 사이의 동형이고, 이로부터 global isomorphism이 따라온다.
:::

이 명제는 두 가지 측면에서 매우 강한 결과이다. 첫째, [정의 6](#def6){: data-lid="umb6o" }의 logarithmic cotangent sheaf $\Omega^1_X(\log D)$는 일반적인 SNC pair $(X, D)$에 대해서는 trivial bundle이 아니다. 그러나 smooth toric variety와 그 toric boundary에 대해서는 언제나 $M$의 기저가 주는 $d\log(\rchi^{m_1}), \ldots, d\log(\rchi^{m_n})$이 global frame을 이루어 $\Omega^1(\log D)$가 rank $n$의 trivial bundle이 된다.

둘째, 비교를 위해 $\Omega^1_{X_\Sigma}$ 자체를 보면 가령 $X_\Sigma = \mathbb{P}^n$의 경우 Euler sequence

$$0 \rightarrow \Omega^1_{\mathbb{P}^n} \rightarrow \mathcal{O}_{\mathbb{P}^n}(-1)^{\oplus(n+1)} \rightarrow \mathcal{O}_{\mathbb{P}^n} \rightarrow 0$$

으로부터 $\Omega^1_{\mathbb{P}^n}$이 trivial bundle이 아니라는 것을 안다. ([\[대수다양체\] §표준선다발, ⁋명제 7](/ko/math/algebraic_varieties/canonical_bundle#prop7){: data-lid="eeu7r" }) 실제로 $\Gamma(\mathbb{P}^n, \Omega^1_{\mathbb{P}^n}) = 0$임이 알려져 있는데도, $\log D$ twist를 가한 $\Omega^1_{\mathbb{P}^n}(\log D)$는 위 명제에 의해 trivial bundle 즉 $\mathcal{O}_{\mathbb{P}^n}^{\oplus n}$이 되어 $n$차원의 global section 공간을 가진다. 이러한 극적인 변화가 정확히 boundary $D = \sum D_\rho$에 *logarithmic* 정보를 허용한 대가이다.

::: 예시 9
$X_\Sigma = \mathbb{P}^1$의 경우, fan은 $N = \mathbb{Z}$에서 두 ray $\rho_+ = \mathbb{R}_{\ge 0} \cdot 1$과 $\rho_- = \mathbb{R}_{\ge 0} \cdot (-1)$로 이루어지며 boundary는 $D = D_{\rho_+} + D_{\rho_-} = \{0\} + \{\infty\}$이다. $M = \mathbb{Z}$의 generator $1 \in M$에 대해 $\rchi^1 = \x$가 $\mathbb{P}^1$의 standard inhomogeneous 좌표이며

$$d\log \x = \frac{\dd{\x}}{\x}$$

는 $\x = 0$과 $\x = \infty$ 양쪽에서 1차 pole만을 가지는 logarithmic form이다 ($\x = \infty$ 근방에서는 $\y = 1/\x$로 좌표를 잡으면 $\dd{\x}/\x = -\dd{\y}/\y$이므로 logarithmic pole임이 확인된다). [명제 8](#prop8){: data-lid="od15a" }이 주장하는 바는 $\Omega^1_{\mathbb{P}^1}(\log D) \cong \mathcal{O}_{\mathbb{P}^1}$이 $\dd{\x}/\x$를 generator로 갖는 trivial bundle이라는 것이며, 이는 $\Omega^1_{\mathbb{P}^1} \cong \mathcal{O}_{\mathbb{P}^1}(-2)$가 *not* trivial인 것과 비교된다.
:::

::: 예시 10
$X_\Sigma = \mathbb{P}^n$의 경우 fan은 $N = \mathbb{Z}^n$의 standard basis $e_1, \ldots, e_n$과 $e_0 = -e_1 - \cdots - e_n$의 $n+1$개 ray로 이루어진다. 각 $e_i$에 대응하는 divisor를 $D_i$라 하면 boundary는 $D = D_0 + D_1 + \cdots + D_n$이고 $[D_0] = [D_1] = \cdots = [D_n] = H$이므로 $D \sim (n+1) H$이다. $M$의 standard basis $e_1^\ast, \ldots, e_n^\ast$에 대해 $\rchi^{e_i^\ast} = \x_i$ ($1 \le i \le n$)가 affine 좌표가 되어

$$\Omega^1_{\mathbb{P}^n}(\log D) \cong \mathcal{O}_{\mathbb{P}^n}^{\oplus n};\qquad \text{기저: } \frac{\dd{\x_1}}{\x_1}, \ldots, \frac{\dd{\x_n}}{\x_n}$$

이 된다. 한편 $-e_1^\ast - \cdots - e_n^\ast \in M$의 logarithmic differential $d\log(\rchi^{-e_1^\ast - \cdots - e_n^\ast}) = -\sum_i \dd{\x_i} / \x_i$가 위의 $n$개 기저의 음의 합으로 자동적으로 표현되는 것은, fan의 ray 개수 $n+1$이 $M$의 rank를 초과해도 $M$ 자체가 결국 모든 logarithmic form들을 매개한다는 것을 보여준다.
:::

::: 예시 11
$X_\Sigma = \mathbb{P}^1 \times \mathbb{P}^1$의 경우 $N = \mathbb{Z}^2$이고 fan은 네 개의 ray $\pm e_1, \pm e_2$와 네 개의 maximal cone으로 이루어진다. Boundary는 네 boundary divisor의 합이며, $M = \mathbb{Z}^2$의 standard basis에 대해

$$\Omega^1_{\mathbb{P}^1 \times \mathbb{P}^1}(\log D) \cong \mathcal{O}^{\oplus 2};\qquad \text{기저: } \frac{\dd{\x}}{\x}, \frac{\dd{\y}}{\y}$$

이 된다. Künneth decomposition

$$\Omega^1_{\mathbb{P}^1 \times \mathbb{P}^1}(\log D) = \pr_1^\ast \Omega^1_{\mathbb{P}^1}(\log D_{\mathbb{P}^1}) \oplus \pr_2^\ast \Omega^1_{\mathbb{P}^1}(\log D_{\mathbb{P}^1})$$

와 [예시 9](#ex9){: data-lid="s5a44" }과 비교하면 두 인자가 정확히 $\dd{\x}/\x$, $\dd{\y}/\y$를 기여함을 알 수 있다.
:::

::: 참고 12
[명제 8](#prop8){: data-lid="ggna0" }은 smooth toric variety를 가정하였다. 일반적인 toric variety $X_\Sigma$에 대해서는 smooth locus의 inclusion $j:U\hookrightarrow X_\Sigma$를 사용하여 $\widehat{\Omega}^1_{X_\Sigma}(\log D)=j_\ast\Omega^1_U(\log D\vert_U)$로 정의한다. $U$는 $\Sigma$의 smooth cone들이 이루는 fan의 toric variety이므로 [명제 8](#prop8){: data-lid="n3tp3" }에 의해 $\Omega^1_U(\log D\vert_U)\cong M\otimes_\mathbb{Z}\mathcal{O}_U$이다. $X_\Sigma$는 normal이고 $X_\Sigma\setminus U$의 codimension은 $2$ 이상이므로 $j_\ast\mathcal{O}_U=\mathcal{O}_{X_\Sigma}$이고, 따라서 $\widehat{\Omega}^1_{X_\Sigma}(\log D)\cong M\otimes_\mathbb{Z}\mathcal{O}_{X_\Sigma}$이다. 자세한 논의는 Cox-Little-Schenck의 §8.1–8.2 참고.
:::

## 표준 인자의 fan-이론적 공식

[명제 8](#prop8){: data-lid="ss1uq" }의 즉각적인 귀결로, top form $\omega_\Sigma := \bigwedge_i d\log(\rchi^{m_i})$가 $X_\Sigma$ 위의 $\Omega^n_{X_\Sigma}(\log D)$의 nowhere-vanishing global section이 되는 것을 알 수 있다. 이 형식은 정확히 canonical bundle의 정보와 연결되며, 이를 통해 [§파노 다양체, ⁋명제 3](/ko/math/toric_geometry/reflexive_polytope_fano#prop3){: data-lid="rraqx" }에서 이미 진술된 $K_{X_\Sigma} = -\sum_\rho D_\rho$를 fan으로부터 직접 유도할 수 있다.

::: 명제 13
Smooth toric variety $X_\Sigma$에 대해, $M$의 임의의 $\mathbb{Z}$-기저 $m_1, \ldots, m_n$를 잡으면 top form

$$\omega_\Sigma := d\log(\rchi^{m_1}) \wedge \cdots \wedge d\log(\rchi^{m_n}) \in \Omega^n_{X_\Sigma}(\log D)(X_\Sigma)$$

는 $\Omega^n_{X_\Sigma}(\log D)$의 nowhere-vanishing global section이며, 기저 선택에 대해 부호를 제외하고 canonical하다. 따라서

$$\Omega^n_{X_\Sigma}(\log D) \cong \mathcal{O}_{X_\Sigma};\qquad K_{X_\Sigma} = -\sum_{\rho \in \Sigma(1)} D_\rho$$

가 성립한다.
:::
::: 증명
[명제 8](#prop8){: data-lid="2hrnx" }에서 $\Omega^1_{X_\Sigma}(\log D) \cong M \otimes \mathcal{O}_{X_\Sigma}$이므로 $\Omega^n_{X_\Sigma}(\log D) \cong \bigwedge^n (M \otimes \mathcal{O}) \cong (\bigwedge^n M) \otimes \mathcal{O} \cong \mathcal{O}_{X_\Sigma}$이며 ($M$이 rank $n$의 free abelian group이므로 $\bigwedge^n M \cong \mathbb{Z}$이다), 그 generator는 정확히 $\omega_\Sigma$이다. $M$의 기저를 바꾸면 $\GL_n(\mathbb{Z})$의 변환에 의해 $\omega_\Sigma$가 $\det \in \{\pm 1\}$배만 변하므로 canonical하다.

이제 $K_{X_\Sigma}$를 계산하기 위해, $\omega_\Sigma$를 $\Omega^n_{X_\Sigma}$의 rational section으로 봐서 $\divisor(\omega_\Sigma)$를 계산한다. Smooth ray $\rho \in \Sigma(1)$에 대해 $\rho$를 face로 갖는 maximal cone $\sigma$를 잡고 (smooth가정에 의해 $\sigma$의 ray들이 $N$의 기저 $v_1, \ldots, v_n$의 일부를 이루며 $v_\rho = v_1$이라 할 수 있다), 그 dual basis $\{v_1^\ast, \ldots, v_n^\ast\} \subseteq M$를 $M$의 기저 $m_i$로 잡자. 그럼 $U_\sigma$ 위에서 $\rchi^{v_i^\ast} = \x_i$이고 $D_\rho \cap U_\sigma = \{\x_1 = 0\}$이며

$$\omega_\Sigma\vert_{U_\sigma} = \frac{\dd{\x_1}}{\x_1} \wedge \frac{\dd{\x_2}}{\x_2} \wedge \cdots \wedge \frac{\dd{\x_n}}{\x_n}$$

이다. $\Omega^n_{X_\Sigma}$의 local trivialization $\dd{\x_1} \wedge \cdots \wedge \dd{\x_n}$과 비교하면

$$\omega_\Sigma\vert_{U_\sigma} = \frac{1}{\x_1 \x_2 \cdots \x_n} \cdot \dd{\x_1} \wedge \cdots \wedge \dd{\x_n}$$

이므로 $\omega_\Sigma$는 $U_\sigma$ 위에서 정확히 $D_\rho$ (즉 $\{\x_1 = 0\}$)를 따라 1차 pole을 갖는다. $\sigma$가 face로 갖지 않는 다른 ray $\rho'$에 대해서는 $U_\sigma$가 $D_{\rho'}$와 만나지 않으므로 $U_\sigma$ 위의 $\omega_\Sigma$의 vanishing order는 0이다. 모든 ray $\rho \in \Sigma(1)$에 걸쳐 종합하면

$$\divisor(\omega_\Sigma) = -\sum_{\rho \in \Sigma(1)} D_\rho.$$

$\Omega^n_{X_\Sigma}$는 $\omega_X = \mathcal{O}(K_X)$이므로 ([\[대수다양체\] §표준선다발, ⁋정의 6](/ko/math/algebraic_varieties/canonical_bundle#def6){: data-lid="r15yh" }) 위 식이 곧 $K_{X_\Sigma} = -\sum_\rho D_\rho$이다.
:::

위 명제는 $\omega_\Sigma$의 두 가지 관점을 동시에 보여준다. 첫째, *log* divisor를 허용하면 ($\Omega^n(\log D)$에서 보면) $\omega_\Sigma$는 nowhere-vanishing이며 따라서 $\Omega^n_{X_\Sigma}(\log D) = \mathcal{O}_{X_\Sigma}$이다. 둘째, 원래의 $\Omega^n_{X_\Sigma}$로 내려가면 $\omega_\Sigma$가 boundary $D$를 따라 정확히 1차 pole을 갖는 rational section이며, 이로부터 $\Omega^n_{X_\Sigma}(D) \cong \mathcal{O}_{X_\Sigma}$, 즉 $K_{X_\Sigma} + D \sim 0$임이 따라온다. 이는 [§파노 다양체, ⁋명제 3](/ko/math/toric_geometry/reflexive_polytope_fano#prop3){: data-lid="fpf6h" }에서 이미 진술된 anticanonical 공식의 정밀한 fan-이론적 출처이다.

## Calabi-Yau hypersurface 위의 Poincaré residue

[명제 13](#prop13){: data-lid="x7y6q" }의 $\omega_\Sigma$가 갖는 또 하나의 핵심적 응용은 anticanonical hypersurface 위의 자연스러운 holomorphic volume form 구성이다. $X_\Sigma$가 smooth Fano toric variety라 가정하고, $f \in H^0(X_\Sigma, \mathcal{O}(-K_{X_\Sigma}))$를 $0$이 아닌 anticanonical section이라 하자. 그럼 $Y := \{f = 0\} \subseteq X_\Sigma$는 $-K_{X_\Sigma}$ linear system 내의 hypersurface이며, [§파노 다양체, ⁋명제 7](/ko/math/toric_geometry/reflexive_polytope_fano#prop7){: data-lid="1e9xe" }의 adjunction에 의해 $Y$가 smooth이면 $K_Y = 0$, 즉 Calabi-Yau hypersurface가 된다.

$Y$가 smooth라 하자. 이 때 $\omega_\Sigma / f$는 $Y$를 따라서만 정확히 1차 pole을 갖는 rational $n$-form이다. $-K_{X_\Sigma} = D$이므로 $f$를 $\divisor(f) + D \ge 0$인 rational function으로 보면 section $f$의 zero divisor는 $Y = \divisor(f) + D$이고, [명제 13](#prop13){: data-lid="v7hqq" }에 의해 $\divisor(\omega_\Sigma) = -D$이므로

$$\divisor\left(\frac{\omega_\Sigma}{f}\right) = -D - (Y - D) = -Y$$

이다. $Y$의 점 근방에서 $Y$의 local equation을 $g$라 하면, 이 식에 의해 $g\omega_\Sigma/f$는 regular이고 nowhere-vanishing인 $n$-form이다. $Y$가 smooth이므로 $\dd{g}$는 $Y$의 각 점에서 $0$이 아니고, 따라서 그 근방에서 적당한 regular $(n-1)$-form $\eta$에 대해

$$\frac{\omega_\Sigma}{f}=\frac{\dd{g}}{g}\wedge\eta$$

로 적을 수 있다. 이 때 $\eta\vert_Y$는 $g$와 $\eta$의 선택에 의존하지 않는다. 다른 local equation $g'=hg$ ($h$는 $0$이 되지 않는 함수)와 $\omega_\Sigma/f=(\dd{g'}/g')\wedge\eta'$이 주어지면 $\dd{g'}/g'=\dd{g}/g+\dd{h}/h$이므로

$$\dd{g}\wedge(\eta-\eta')=g\frac{\dd{h}}{h}\wedge\eta'$$

이고, 우변은 $Y$의 각 점에서 $0$이다. 그럼 $Y$의 각 점에서 $\eta-\eta'$은 $\dd{g}\wedge\theta$의 꼴이고 $\dd{g}$를 $Y$에 제한한 것은 $0$이므로 $\eta\vert_Y=\eta'\vert_Y$이다. 따라서 이들은 $Y$ 전체에서 정의된 $(n-1)$-form

$$\operatorname{Res}_Y\left(\frac{\omega_\Sigma}{f}\right)=\eta\vert_Y \in H^0(Y, \omega_Y)$$

를 정의하며, 이를 $\omega_\Sigma/f$의 *Poincaré residue*라 부른다. $\dd{g}\wedge\eta=g\omega_\Sigma/f$는 $Y$의 어느 점에서도 $0$이 아니므로 $\eta\vert_Y$도 그러하고, 따라서 Poincaré residue는 $Y$ 위의 nowhere-vanishing holomorphic volume form이다.

즉 logarithmic differential의 toric variety 위에서의 자연스러움이 곧 Calabi-Yau hypersurface의 정준 volume form의 자연스러움으로 직접 변환된다.

---

**참고문헌**

**[CLS]** D. A. Cox, J. B. Little, H. K. Schenck, *Toric Varieties*, Graduate Studies in Mathematics 124, AMS, 2011. (Chapter 8: differential forms on toric varieties; §8.1–8.2에서 $\Omega^1(\log D)$의 위 trivialization을 자세히 다룬다.)  
**[Oda]** T. Oda, *Convex Bodies and Algebraic Geometry: An Introduction to the Theory of Toric Varieties*, Springer, 1988.
