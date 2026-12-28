---
title: "Ruled surface와 Noether–Enriques 정리"
description: "곡선 위에 P¹을 fiber로 갖는 surface를 다룬다. 곡선의 function field 위의 conic이 점을 갖는다는 것으로부터 Noether–Enriques 정리를 임의의 표수에서 증명하고, geometrically ruled surface가 rank 2 vector bundle의 projectivization임을 보인다. 이어서 그 Picard group과 교차수, canonical divisor, 그리고 singular fiber의 모양을 계산한다."
excerpt: "P¹을 fiber로 갖는 surface의 구조와 불변량"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/ruled_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 6

published: false
---

Smooth projective curve $B$에 대하여 $B\times\mathbb{P}^1$과 birational한 surface를 생각하자. 이러한 surface는 $\mathbb{P}^1$인 curve들로 덮이고, 이 curve들과 canonical divisor의 intersection number가 음수이므로 모든 plurigenus가 $0$이다. 이번 글에서는 이들 가운데 $B$로의 morphism이 있고 그 fiber가 모두 $\mathbb{P}^1$인 것들을 다룬다. 

첫 번째 질문은 이러한 morphism이 $B$에서 local하게 projection $U\times\mathbb{P}^1\rightarrow U$와 같은지이다. 각 fiber가 $\mathbb{P}^1$이라는 것만으로는 이것이 자명하지 않으며, base의 차원이 $2$ 이상이면 실제로 거짓이다. ([\[곡선의 모듈라이\] §곡선의 family, ⁋예시 2](/ko/math/moduli_of_curves/families_of_curves#ex2){: data-lid="w5p01" }) 우리는 base가 곡선일 때에는 이것이 성립한다는 Noether–Enriques 정리를 증명하고, 이로부터 이러한 surface가 언제나 $B$ 위의 rank $2$ vector bundle에서 온다는 것을 얻는다. 그럼 surface에 대한 질문은 $B$ 위의 vector bundle에 대한 질문이 된다. 

앞선 글들과 같이 $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, surface는 $\mathbb{K}$ 위의 smooth projective connected surface이다. $B$는 언제나 smooth projective connected curve이고 $b=g(B)$는 그 genus이다. Topological한 불변량을 말할 때에는 $\mathbb{K}=\mathbb{C}$라 가정한다. 

## Ruled surface

::: 정의 1
Surface $X$가 어떤 $B$에 대하여 $B\times\mathbb{P}^1$과 birational하면 $X$를 $B$ 위의 *ruled surface<sub>선직면</sub>*라 부른다. 한편 surface $X$와 morphism $\varphi:X\rightarrow B$의 짝으로서, 모든 $p\in B$에 대하여 scheme-theoretic fiber $F_p=\varphi^{-1}(p)$가 $\mathbb{P}^1$과 isomorphic한 것을 $B$ 위의 *geometrically ruled surface*라 부른다. 
:::

$F_p$는 divisor로는 $\varphi^\ast p$이다. Ruled surface는 birational class에 대한 조건이므로 $B$로의 morphism을 가질 필요가 없다. 가령 $\mathbb{P}^2$는 $\mathbb{P}^1\times\mathbb{P}^1$과 birational하므로 $\mathbb{P}^1$ 위의 ruled surface이지만, $\mathbb{P}^2$에서는 임의의 두 curve가 만나므로 $\mathbb{P}^2$에서 곡선으로의 morphism은 상수뿐이다. 거꾸로 geometrically ruled surface가 ruled surface라는 것은 아래의 [정리 3](#thm3){: data-lid="lzaq0" }에서 나온다. 

$\varphi:X\rightarrow B$가 surface에서 $B$로의 전사인 morphism이면, 그 fiber들의 intersection number는 다음과 같이 계산된다. Irreducible curve $D\subset X$에 대하여 $D\cdot F_p=\deg(\varphi\vert_D)^\ast\mathcal{O}_B(p)$이므로 이 값은 $p$에 의존하지 않고, $\varphi\vert_D$가 상수이면 $0$, 그렇지 않으면 $D\rightarrow B$의 degree이다. 따라서 모든 $F_p$는 서로 numerically equivalent하다. 이 class를 $F$로 적으면 서로 다른 두 fiber는 만나지 않으므로 $F^2=0$이다. 어떤 $F_p$가 $\mathbb{P}^1$과 isomorphic하면 [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="y6gqt" }에 의하여

$$K_X\cdot F=-2\tag{1}$$

이다. 

## Noether–Enriques 정리

$\varphi$의 fiber가 $\mathbb{P}^1$일 때 $\varphi$를 $B$에서 local하게 trivial하게 만드는 데에 필요한 것은 section 하나이다. Section은 generic fiber의 $\mathbb{K}(B)$-rational point와 같고, generic fiber는 $\mathbb{K}(B)$ 위의 conic으로 적히므로, 문제는 $\mathbb{K}(B)$ 위의 이차방정식이 해를 갖는지로 바뀐다. $\mathbb{K}(B)$의 transcendence degree가 $1$이라는 것이 다음의 계산에 쓰인다. 

::: 보조정리 2 (Tsen)
$q$가 $\mathbb{K}(B)$를 계수로 갖고 변수가 세 개인 homogeneous polynomial이고 그 degree가 $2$라 하자. 그럼 $q(x_1,x_2,x_3)=0$이고 모두 $0$은 아닌 $x_1,x_2,x_3\in\mathbb{K}(B)$가 존재한다. 
:::
::: 증명
$q$의 계수들은 유한개의 유리함수이므로, 이들이 모두 $H^0(B,\mathcal{O}_B(A))$에 속하도록 하는 effective divisor $A$를 택할 수 있다. 점 $o\in B$와 정수 $n\geq0$에 대하여 $V_n=H^0(B,\mathcal{O}_B(no))$라 하면, $x_1,x_2,x_3\in V_n$일 때 $q(x_1,x_2,x_3)$은 $W_n=H^0(B,\mathcal{O}_B(2no+A))$에 속한다. $n$이 충분히 크면 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋명제 3](/ko/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="hhl1o" }에 의하여

$$\dim V_n^{\oplus3}=3(n+1-b),\qquad \dim W_n=2n+\deg A+1-b$$

이므로 $\dim V_n^{\oplus3}>\dim W_n$이다. $V_n$과 $W_n$의 basis를 고정하면, map

$$V_n^{\oplus3}\rightarrow W_n;\qquad (x_1,x_2,x_3)\mapsto q(x_1,x_2,x_3)$$

의 각 성분은 $V_n^{\oplus3}$의 좌표에 대한 $2$차의 homogeneous polynomial이다. 따라서 이들의 공통 영점집합은 원점을 포함하고, $\mathbb{A}^{3(n+1-b)}$에서 $\dim W_n$개의 방정식으로 정의되므로 원점을 지나는 그 irreducible component의 차원은 $1$ 이상이다. ([\[가환대수학\] §차원, ⁋정리 7](/ko/math/commutative_algebra/Krull_dimension#thm7){: data-lid="53v39" }) $\mathbb{K}$가 algebraically closed이므로 이 component는 원점이 아닌 점을 갖고, 이것이 구하는 해이다. 
:::

위의 증명은 변수의 개수 $3$이 degree $2$보다 크다는 것만을 사용한다. 변수가 두 개인 경우에는 이 결과가 성립하지 않는다. $f\in\mathbb{K}(B)$가 제곱이 아니면 $\x^2-f\y^2$은 자명하지 않은 해를 갖지 않기 때문이다. 

::: 정리 3 (Noether–Enriques)
$\varphi:X\rightarrow B$를 surface $X$에서 $B$로의 morphism이라 하고, 어떤 $p\in B$에 대하여 $F_p\cong\mathbb{P}^1$이라 하자. 

1. $\varphi$는 section을 갖는다. 곧 $\varphi\circ\sigma=\id_B$인 morphism $\sigma:B\rightarrow X$가 존재한다. 
2. $p$의 열린근방 $U$와 $U$ 위의 isomorphism $\varphi^{-1}(U)\cong U\times\mathbb{P}^1$이 존재한다. 

특히 $X$는 $B$ 위의 ruled surface이다. 
:::
::: 증명
**$p$의 근방의 fiber.** $F_p$가 $1$차원이므로 $\varphi$는 상수가 아니고, 따라서 전사이다. $B$의 closed point에서의 local ring은 PID이고 $X$는 integral이므로 $\varphi$는 flat이다. ([\[스킴\] §평탄사상, ⁋명제 5](/ko/math/scheme_theory/flat_morphisms#prop5){: data-lid="43xm5" }) $x\in X$에 대하여 $\varphi(x)$에서의 $B$의 local parameter를 $\tau$라 하면, $x$를 지나는 fiber가 $x$에서 smooth인 것은 $\varphi^\ast\tau\not\in\mathfrak{m}_x^2$인 것과 같다. 이 조건이 성립하지 않는 점들은 $X$의 closed subset을 이루고 $F_p$와 만나지 않는다. $\varphi$는 closed map이므로 $p$의 어떤 열린근방 $U_1$ 위에서 $\varphi$는 smooth이다. $h^0(\mathcal{O}_{F_p})=1$이고 $h^1(\mathcal{O}_{F_p})=0$이므로, [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋정리 4](/ko/math/moduli_of_curves/cohomology_and_base_change#thm4){: data-lid="9z5ow" }에 의하여 $U_1$을 줄여 모든 $t\in U_1$에 대하여 $h^0(\mathcal{O}_{F_t})=1$이고 $h^1(\mathcal{O}_{F_t})=0$이라 할 수 있다. 그럼 $\varphi^{-1}(U_1)\rightarrow U_1$의 geometric fiber는 모두 connected이고 genus가 $0$인 smooth curve이다. 

**Conic으로의 embedding.** $\omega$를 $\varphi^{-1}(U_1)\rightarrow U_1$의 relative canonical line bundle이라 하자. $\omega^{-1}$의 fiber에서의 degree는 $2$이므로, [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋정리 13](/ko/math/moduli_of_curves/cohomology_and_base_change#thm13){: data-lid="b9b1e" }에 의하여 $\mathcal{V}=\varphi_\ast\omega^{-1}$은 $U_1$ 위의 rank $3$ vector bundle이고 closed embedding $\varphi^{-1}(U_1)\rightarrow\mathbb{P}(\mathcal{V}^\vee)$가 존재한다. $U_1$의 generic point 위의 fiber를 생각하면, $\varphi$의 generic fiber $X_\eta$는 $\mathbb{P}^2_{\mathbb{K}(B)}$에 포함되는 integral curve이고 $\mathcal{O}(1)$의 $X_\eta$로의 restriction의 degree는 $2$이다. 따라서 $X_\eta$는 degree가 $2$인 homogeneous polynomial $q$의 zero scheme이다. 

**Section.** [보조정리 2](#lem2){: data-lid="6o2fi" }에 의하여 $X_\eta$는 $\mathbb{K}(B)$-rational point를 갖는다. 이는 $B$의 generic point의 근방에서 정의된 $\varphi$의 section이다. $B$는 smooth curve이고 $\varphi$는 proper이므로, valuative criterion에 의하여 이 section은 $B$ 전체로 유일하게 확장된다. ([\[스킴\] §값매김환, ⁋정리 11](/ko/math/scheme_theory/valuative_criteria#thm11){: data-lid="g7jlm" }) 이것이 첫째 결과이다. 

**Local triviality.** $\varphi^{-1}(U_1)\rightarrow U_1$은 genus $0$의 smooth curve의 family이고 section을 가지므로, [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋명제 14](/ko/math/moduli_of_curves/cohomology_and_base_change#prop14){: data-lid="0atft" }에 의하여 $U_1$ 위의 rank $2$ vector bundle $\mathcal{E}_1$이 존재하여 $\varphi^{-1}(U_1)\cong\mathbb{P}(\mathcal{E}_1)$이다. $U\subseteq U_1$을 $\mathcal{E}_1$이 trivial이 되는 $p$의 열린근방으로 택하면 둘째 결과를 얻는다. 
:::

이 증명에서 base의 차원이 $1$이라는 것은 [보조정리 2](#lem2){: data-lid="4duo7" }와 section의 확장에 쓰였다. $\mathbb{K}=\mathbb{C}$이면 [보조정리 2](#lem2){: data-lid="irvam" } 대신 surface의 topology를 사용할 수도 있다. $K_X$가 effective divisor $D$와 linearly equivalent하면 $F^2=0$이므로 $D\cdot F\geq0$이 되어 식 (1)에 모순이고, 따라서 $H^2(X,\mathcal{O}_X)=0$이다. 그럼 exponential sequence에 의하여 $\Pic(X)\rightarrow H^2(X;\mathbb{Z})$는 전사이다. $H^2(X;\mathbb{Z})$를 torsion으로 나눈 것에서 $F=mG$이고 $m\geq1$이면 $G$는 divisor의 class이고 $G^2+K_X\cdot G=-2/m$은 짝수이므로 $m=1$이다. 따라서 Poincaré duality에 의하여 $H\cdot F=1$인 divisor $H$가 존재하고, [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋명제 14](/ko/math/moduli_of_curves/cohomology_and_base_change#prop14){: data-lid="iny0a" }의 증명에서 section이 정의하는 line bundle 대신 $\mathcal{O}_X(H)$를 쓸 수 있다. 

## Rank 2 vector bundle과 section

$B$ 위의 rank $2$ vector bundle $\mathcal{E}$에 대하여 $\mathbb{P}(\mathcal{E})$는 $\mathcal{E}$의 fiber 안의 직선들의 공간이다. $\varphi:\mathbb{P}(\mathcal{E})\rightarrow B$ 위의 tautological line bundle은 $\mathcal{O}(-1)\subset\varphi^\ast\mathcal{E}$이고, $\varphi_\ast\mathcal{O}(1)=\mathcal{E}^\vee$이다. 이는 quotient line의 공간을 $\mathbb{P}(\mathcal{E})$로 적는 규약과 반대이며, 그 규약에서의 $\mathbb{P}(\mathcal{E})$는 우리의 $\mathbb{P}(\mathcal{E}^\vee)$이다. 

::: 정리 4
다음이 성립한다. 

1. $B$ 위의 임의의 rank $2$ vector bundle $\mathcal{E}$에 대하여 $\mathbb{P}(\mathcal{E})\rightarrow B$는 geometrically ruled surface이고, 거꾸로 $B$ 위의 모든 geometrically ruled surface는 $B$ 위에서 이러한 $\mathbb{P}(\mathcal{E})$와 isomorphic하다. 
2. $B$ 위의 두 rank $2$ vector bundle $\mathcal{E},\mathcal{E}'$에 대하여, $\mathbb{P}(\mathcal{E})$와 $\mathbb{P}(\mathcal{E}')$이 $B$ 위에서 isomorphic한 것은 어떤 line bundle $\mathcal{M}$에 대하여 $\mathcal{E}'\cong\mathcal{E}\otimes\mathcal{M}$인 것과 동치이다. 
:::
::: 증명
1. $\mathbb{P}(\mathcal{E})$는 $B$에서 local하게 $U\times\mathbb{P}^1$이므로 smooth이고 connected이며, projective curve 위의 projective bundle이므로 projective이다. 거꾸로 $\varphi:X\rightarrow B$가 geometrically ruled surface라 하자. [정리 3](#thm3){: data-lid="b9tju" }의 증명에서 본 것과 같이 $\varphi$는 genus $0$의 smooth curve의 family이고 section을 가지므로, [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋명제 14](/ko/math/moduli_of_curves/cohomology_and_base_change#prop14){: data-lid="so18l" }를 $B$ 전체에 적용하면 된다. 

2. $\mathcal{E}$의 fiber 안의 직선에 $\mathcal{M}$의 fiber를 tensor하면 $\mathcal{E}\otimes\mathcal{M}$의 fiber 안의 직선을 얻으므로 $\mathbb{P}(\mathcal{E})\cong\mathbb{P}(\mathcal{E}\otimes\mathcal{M})$이다. 거꾸로 $\psi:\mathbb{P}(\mathcal{E})\rightarrow\mathbb{P}(\mathcal{E}')$이 $B$ 위의 isomorphism이라 하자. $\psi^\ast\mathcal{O}_{\mathbb{P}(\mathcal{E}')}(1)$과 $\mathcal{O}_{\mathbb{P}(\mathcal{E})}(1)$은 모든 fiber에서 degree가 $1$이므로, [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 15](/ko/math/moduli_of_curves/cohomology_and_base_change#cor15){: data-lid="x3493" }에 의하여 $B$ 위의 어떤 line bundle $\mathcal{N}$에 대하여 $\psi^\ast\mathcal{O}_{\mathbb{P}(\mathcal{E}')}(1)\cong\mathcal{O}_{\mathbb{P}(\mathcal{E})}(1)\otimes\varphi^\ast\mathcal{N}$이다. 양변에 $\varphi_\ast$를 취하면 $\mathcal{E}'^\vee\cong\mathcal{E}^\vee\otimes\mathcal{N}$이므로 $\mathcal{E}'\cong\mathcal{E}\otimes\mathcal{N}^{-1}$이다. 
:::

$X=\mathbb{P}(\mathcal{E})$라 하고 $h=c_1(\mathcal{O}(1))$이라 하자. $\varphi$의 section $\sigma$는 각 점 $p\in B$마다 $\mathcal{E}_p$ 안의 직선을 하나씩 고르는 것이므로, $\mathcal{E}$의 line subbundle $\mathcal{L}=\sigma^\ast\mathcal{O}(-1)$과 같다. 여기서 *line subbundle*은 $\mathcal{E}/\mathcal{L}$이 다시 line bundle인 $\mathcal{L}\subset\mathcal{E}$를 뜻한다. $\sigma$와 그 image인 curve $\sigma(B)$를 구별하지 않고 둘 다 section이라 부른다. 

::: 명제 5
$X=\mathbb{P}(\mathcal{E})$이고, section $C\subset X$가 line subbundle $\mathcal{L}\subset\mathcal{E}$에 대응한다고 하자. $\mathcal{N}=\mathcal{E}/\mathcal{L}$이라 하면 다음이 성립한다. 

1. $\mathcal{O}_X(C)\cong\mathcal{O}(1)\otimes\varphi^\ast\mathcal{N}$이고, $h\cdot C=-\deg\mathcal{L}$이다. 
2. $C\cong B$로 보면 $C$의 normal bundle은 $\mathcal{L}^{-1}\otimes\mathcal{N}$이고,

    $$C^2=\deg\mathcal{N}-\deg\mathcal{L}=\deg\mathcal{E}-2\deg\mathcal{L}\tag{2}$$

    이다. 
3. 또 다른 section $C'$이 $\mathcal{L}'\subset\mathcal{E}$에 대응하면 $C\cdot C'=\deg\mathcal{E}-\deg\mathcal{L}-\deg\mathcal{L}'$이다. $C\cap C'=\emptyset$인 것은 $\mathcal{E}=\mathcal{L}\oplus\mathcal{L}'$인 것과 동치이다. 
:::
::: 증명
1. 합성 $\mathcal{O}(-1)\rightarrow\varphi^\ast\mathcal{E}\rightarrow\varphi^\ast\mathcal{N}$은 $\mathcal{O}(1)\otimes\varphi^\ast\mathcal{N}$의 section $s$를 정의하고, $s$는 직선이 $\mathcal{L}$에 포함되는 점에서 소멸한다. $\mathcal{L}$의 generator $e_1$과 이를 확장한 $\mathcal{E}$의 local basis $e_1,e_2$를 택하여 직선을 $x_1e_1+x_2e_2$로 적으면 $s$는 homogeneous coordinate $x_2$이므로, 그 zero scheme은 $C$이다. $\mathcal{O}(-1)\vert_C$는 $\mathcal{L}$에 대응하므로 $h\cdot C=-\deg\mathcal{L}$이다. 

2. $\mathcal{O}_X(C)\vert_C$는 1에 의하여 $\mathcal{L}^{-1}\otimes\mathcal{N}$에 대응한다. 

3. $\mathcal{O}_X(C')\vert_C$는 $\mathcal{L}^{-1}\otimes\mathcal{E}/\mathcal{L}'$에 대응하므로 그 degree는 $\deg\mathcal{E}-\deg\mathcal{L}'-\deg\mathcal{L}$이다. $C$와 $C'$이 만나지 않는 것은 모든 $p\in B$에서 $\mathcal{L}_p\neq\mathcal{L}'_p$인 것이고, 이는 $\mathcal{L}\oplus\mathcal{L}'\rightarrow\mathcal{E}$가 isomorphism인 것과 같다. 
:::

식 (2)에 의하여 $\deg\mathcal{L}$이 클수록 $C^2$은 작다. $\mathcal{E}$를 $\mathcal{E}\otimes\mathcal{M}$으로 바꾸면 $\deg\mathcal{E}$는 $2\deg\mathcal{M}$만큼, $\deg\mathcal{L}$은 $\deg\mathcal{M}$만큼 바뀌므로 $C^2$은 변하지 않는다. $h$는 $h-\varphi^\ast c_1(\mathcal{M})$으로 바뀐다. 

## Picard group과 불변량

::: 정리 6
$X=\mathbb{P}(\mathcal{E})$이고 $d=\deg\mathcal{E}$라 하자. 

1. $\Pic(X)=\mathbb{Z}h\oplus\varphi^\ast\Pic(B)$이고 $\varphi^\ast$는 단사이다. 
2. $\Num(X)=\mathbb{Z}h\oplus\mathbb{Z}F$이고 $h^2=-d$, $h\cdot F=1$, $F^2=0$이다. 특히 $\rho(X)=2$이다. 
3. $K_X\sim-2h+\varphi^\ast(K_B-c_1(\mathcal{E}))$이고, 따라서 $K_X\equiv-2h+(2b-2-d)F$이며 $K_X^2=8(1-b)$이다. 
4. $q(X)=b$, $p_g(X)=0$, $\rchi(\mathcal{O}_X)=1-b$이고, 모든 $n\geq1$에 대하여 $P_n(X)=0$이다. 
5. $\mathbb{K}=\mathbb{C}$이면 $b_1(X)=2b$, $b_2(X)=2$이고 $e(X)=4(1-b)$이다. 
:::
::: 증명
1. $D$를 $X$의 divisor라 하고 $m=D\cdot F$라 하자. $\mathcal{O}_X(D-mh)$는 모든 fiber에서 degree가 $0$이므로 trivial이고, [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 15](/ko/math/moduli_of_curves/cohomology_and_base_change#cor15){: data-lid="v0kq6" }에 의하여 $\varphi^\ast\Pic(B)$에 속한다. $h\cdot F=1$이므로 $\mathbb{Z}h\cap\varphi^\ast\Pic(B)=0$이다. $\varphi_\ast\varphi^\ast\mathcal{M}\cong\mathcal{M}$이므로 $\varphi^\ast$는 단사이다. 

2. $\mathcal{M}\in\Pic(B)$에 대하여 $\varphi^\ast\mathcal{M}\equiv(\deg\mathcal{M})F$이다. $F^2=0$과 $h\cdot F=1$은 이미 보았다. [정리 3](#thm3){: data-lid="u53ui" }에 의하여 section $C$가 존재하고, 이에 대응하는 $\mathcal{L}$과 $\mathcal{N}$에 대하여 [명제 5](#prop5){: data-lid="b0r2s" }에서 $h\equiv C-(\deg\mathcal{N})F$이므로

    $$h^2=h\cdot C-\deg\mathcal{N}=-\deg\mathcal{L}-\deg\mathcal{N}=-d$$

    이다. $mh+kF\equiv0$이면 $F$, $h$와의 intersection number로부터 $m=0$이고 $k=0$이다. 

3. Relative Euler sequence $0\rightarrow\mathcal{O}\rightarrow\varphi^\ast\mathcal{E}\otimes\mathcal{O}(1)\rightarrow\mathcal{T}_{X/B}\rightarrow0$의 determinant를 비교하면 ([\[대수다양체\] §표준선다발, ⁋명제 11](/ko/math/algebraic_varieties/canonical_bundle#prop11){: data-lid="b6pqp" }) $\mathcal{T}_{X/B}\cong\mathcal{O}(2)\otimes\varphi^\ast\det\mathcal{E}$이다. $\varphi$는 smooth이므로 $\omega_X\cong\mathcal{T}_{X/B}^{-1}\otimes\varphi^\ast\omega_B$이고, 이것이 원하는 식이다. 2에 의하여

    $$K_X^2=4h^2-4(2b-2-d)=-4d-8b+8+4d=8(1-b)$$

    이다. 

4. $\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$이고 $i>0$이면 $H^i(F_p,\mathcal{O}_{F_p})=0$이므로 $R^i\varphi_\ast\mathcal{O}_X=0$이다. ([\[곡선의 모듈라이\] §Cohomology와 base change, ⁋명제 11](/ko/math/moduli_of_curves/cohomology_and_base_change#prop11){: data-lid="qjhga" }, [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="zviut" }) 따라서 Leray spectral sequence에 의하여 $H^i(X,\mathcal{O}_X)\cong H^i(B,\mathcal{O}_B)$이다. $F$는 irreducible이고 $F^2=0$이므로 임의의 effective divisor $D$에 대하여 $D\cdot F\geq0$인데, $nK_X\cdot F=-2n<0$이므로 $P_n(X)=0$이다. 

5. [\[대수적 위상수학\] §사영다발과 Leray–Hirsch 정리, ⁋정리 3](/ko/math/algebraic_topology/projective_bundles#thm3){: data-lid="uorxj" }에 의하여 $H^\bullet(X;\mathbb{Z})$는 $1$과 $c_1(\mathcal{O}(-1))$을 basis로 하는 $H^\bullet(B;\mathbb{Z})$ 위의 free module이다. 따라서 $b_1(X)=2b$, $b_2(X)=1+1=2$, $b_3(X)=2b$이고 $e(X)=2-4b+2$이다. 
:::

세 값 $\rchi(\mathcal{O}_X)=1-b$, $K_X^2=8(1-b)$, $e(X)=4(1-b)$는 Noether formula $12\rchi(\mathcal{O}_X)=K_X^2+e(X)$를 만족한다. 또 section $C$에 대하여 $C\equiv h+(\deg\mathcal{N})F$이고 $\deg\mathcal{N}-d=-\deg\mathcal{L}$이므로

$$K_X\cdot C=2d-2\deg\mathcal{N}+2b-2-d=2b-2-C^2$$

이고, 이는 $C\cong B$의 genus formula와 맞는다. 

[정리 6](#thm6){: data-lid="rdvdr" }에서 $q$와 plurigenera는 birational 불변량이므로 임의의 ruled surface에 대해서도 알 수 있다. $B$가 $X$로부터 결정된다는 것은 다음의 사실에서 나온다. 

::: 보조정리 7
$b\geq1$이면 모든 morphism $\mathbb{P}^1\rightarrow B$는 상수이다. 
:::
::: 증명
상수가 아닌 $f:\mathbb{P}^1\rightarrow B$가 있다고 하고, $f^\ast$에 의하여 $\mathbb{K}(B)$를 $\mathbb{K}(t)=\mathbb{K}(\mathbb{P}^1)$의 subfield로 보자. $L$을 $\mathbb{K}(t)$에서 $\mathbb{K}(B)$ 위에서 separable인 원소들의 field라 하자. $\mathbb{K}$의 표수가 $0$이면 $L=\mathbb{K}(t)$이다. 표수가 $\ell>0$이면 $\mathbb{K}(t)$는 $L$의 purely inseparable extension이고, 그 degree를 $\ell^m$이라 하면 모든 $x\in\mathbb{K}(t)$에 대하여 $x^{\ell^m}\in L$이다. 따라서 $\mathbb{K}(t^{\ell^m})\subseteq L$이고, 두 field 위에서 $\mathbb{K}(t)$의 degree가 모두 $\ell^m$이므로 $L=\mathbb{K}(t^{\ell^m})$이다. 어느 경우이든 $L$은 $\mathbb{P}^1$의 function field이므로, $f$를 $\mathbb{K}(\mathbb{P}^1)/\mathbb{K}(B)$가 separable인 것으로 바꿀 수 있다. 그럼 $f$는 $\mathbb{P}^1$의 어떤 nonempty open subset에서 étale이고, $1$-form의 pullback $H^0(B,\omega_B)\rightarrow H^0(\mathbb{P}^1,\omega_{\mathbb{P}^1})=0$은 단사이다. 이는 $h^0(B,\omega_B)=b\geq1$에 모순이다. 
:::

::: 따름정리 8
$X$가 $B$ 위의 ruled surface이면 $q(X)=b$이고 $p_g(X)=P_n(X)=0$ ($n\geq1$)이다. 또 $X$가 $B'$ 위의 ruled surface이기도 하면 $B\cong B'$이다. 
:::
::: 증명
[§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="qobwz" }와 [§Rational map의 해소, ⁋따름정리 10](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor10){: data-lid="hoomj" }에 의하여 $X=B\times\mathbb{P}^1$이라 해도 되고, 이 경우는 [정리 6](#thm6){: data-lid="el9s5" }이다. 특히 $g(B')=b$이다. $b=0$이면 $B\cong\mathbb{P}^1\cong B'$이다. $b\geq1$이라 하고 birational map $B\times\mathbb{P}^1\dashrightarrow B'\times\mathbb{P}^1$과 $B'$으로의 projection의 합성을 $\psi$라 하자. $\psi$가 정의되지 않는 점은 유한개이므로, 유한개를 제외한 $p\in B$에 대하여 $\psi$는 $\{p\}\times\mathbb{P}^1$에서 정의되고 [보조정리 7](#lem7){: data-lid="pv0wh" }에 의하여 상수이다. 따라서 $\psi$는 rational map $\theta:B\dashrightarrow B'$을 지난다. 역방향의 birational map에서 얻는 $\theta':B'\dashrightarrow B$는 $\theta$의 inverse이므로 $B$와 $B'$은 birational하고, 따라서 isomorphic하다. 
:::

## Self-intersection이 가장 작은 section

[정리 4](#thm4){: data-lid="jp0pb" }에 의하여 geometrically ruled surface의 분류는 rank $2$ vector bundle의 분류와 같다. 식 (2)를 사용하면 vector bundle의 line subbundle에 대한 정보를 section의 self-intersection number로 읽을 수 있다. 

::: 명제 9
$X=\mathbb{P}(\mathcal{E})$에 대하여 다음이 성립한다. 

1. 모든 section $C$에 대하여 $C^2\equiv\deg\mathcal{E}\pmod2$이고, section들의 self-intersection number에는 최솟값이 존재한다. 이 최솟값을 갖는 section을 $C_0$이라 하면 $C_0^2\leq2b$이다. 
2. $\mathcal{E}$가 두 line bundle의 direct sum $\mathcal{L}\oplus\mathcal{L}'$이고 $\deg\mathcal{L}\geq\deg\mathcal{L}'$이면 $C_0^2=\deg\mathcal{L}'-\deg\mathcal{L}\leq0$이다. 
3. $\mathcal{E}$가 두 line bundle의 direct sum이 아니면 모든 section $C$에 대하여 $C^2\geq2-2b$이다. 
4. $C_0^2<0$이면 $C_0$은 $X$에서 self-intersection number가 음수인 유일한 irreducible curve이다. 
:::
::: 증명
1. 합동식은 식 (2)에서 나온다. $\mathcal{E}$의 line subbundle $\mathcal{L}$을 하나 택하고 $\mathcal{N}=\mathcal{E}/\mathcal{L}$이라 하자. 임의의 line subbundle $\mathcal{L}'$에 대하여 합성 $\mathcal{L}'\rightarrow\mathcal{E}\rightarrow\mathcal{N}$이 $0$이면 $\mathcal{L}'=\mathcal{L}$이고, $0$이 아니면 $\deg\mathcal{L}'\leq\deg\mathcal{N}$이다. 따라서 line subbundle의 degree는 위로 유계이고, 최솟값이 존재한다. 

    $d=\deg\mathcal{E}$라 하고, $d+2m\geq2b-1$인 가장 작은 정수 $m$과 degree가 $m$인 line bundle $\mathcal{M}$을 택하자. $\mathcal{E}\otimes\mathcal{M}$은 두 line bundle의 extension이므로 Riemann–Roch 정리에 의하여

    $$h^0(B,\mathcal{E}\otimes\mathcal{M})\geq\rchi(\mathcal{E}\otimes\mathcal{M})=d+2m+2(1-b)\geq1$$

    이다. 이 $0$이 아닌 section이 zero를 갖는 divisor를 $Z\geq0$이라 하면 $\mathcal{O}_B(Z)$는 $\mathcal{E}\otimes\mathcal{M}$의 line subbundle이고, 이에 대응하는 section $C$는 $C^2=d+2m-2\deg Z\leq d+2m\leq2b$를 만족한다. 

2. $\mathcal{L}$에 대응하는 section의 self-intersection number는 $\deg\mathcal{L}'-\deg\mathcal{L}$이다. $\mathcal{L}$이 아닌 line subbundle의 degree는 1에서 본 것과 같이 $\deg\mathcal{L}'\leq\deg\mathcal{L}$ 이하이므로 이것이 최솟값이다. 

3. $C$에 대응하는 line subbundle을 $\mathcal{L}$, quotient를 $\mathcal{N}$이라 하자. Extension $0\rightarrow\mathcal{L}\rightarrow\mathcal{E}\rightarrow\mathcal{N}\rightarrow0$이 split하지 않으므로 $H^1(B,\mathcal{N}^{-1}\otimes\mathcal{L})\neq0$이고, Serre duality에 의하여 $H^0(B,\omega_B\otimes\mathcal{N}\otimes\mathcal{L}^{-1})\neq0$이다. 따라서 $2b-2+\deg\mathcal{N}-\deg\mathcal{L}\geq0$이다. 

4. $C_0^2=-n<0$이라 하자. $C_0\cdot F=1$이므로 [정리 6](#thm6){: data-lid="cmmh9" }에 의하여 $C_0$과 $F$는 $\Num(X)$의 basis이다. $D\equiv aC_0+cF$를 $C_0$이 아닌 irreducible curve라 하면 $a=D\cdot F\geq0$이고 $c-na=D\cdot C_0\geq0$이므로

    $$D^2=-na^2+2ac=a(2c-na)\geq na^2\geq0$$

    이다. 
:::

1의 부등식은 최선의 것이 아니다. Nagata의 정리에 의하면 언제나 $C_0^2\leq b$이지만 이 글에서는 쓰지 않는다. $C_0^2$의 parity는 $\deg\mathcal{E}$의 parity이고, 이는 surface $X$만으로 정해진다. $\Num(X)$의 원소 $D=mh+kF$에 대하여 $D^2=-dm^2+2mk$이므로, 모든 $D$에 대하여 $D^2$이 짝수인 것이 $d$가 짝수인 것과 같기 때문이다. 

$b=1$이면 2와 3에 의하여 $\mathcal{E}$가 두 line bundle의 direct sum이 아닐 때 $0\leq C_0^2\leq2$이다. 다음 예시는 $C_0^2=0$이면서도 $C_0$이 움직이지 않는 경우이다. 

::: 예시 10
$\mathbb{K}=\mathbb{C}$이고 $B$가 타원곡선이라 하자. $H^1(B,\mathcal{O}_B)\cong\mathbb{C}$이므로 split하지 않는 extension

$$0\rightarrow\mathcal{O}_B\rightarrow\mathcal{E}\rightarrow\mathcal{O}_B\rightarrow0$$

이 존재한다. $X=\mathbb{P}(\mathcal{E})$라 하고 subbundle $\mathcal{O}_B$에 대응하는 section을 $C_0$이라 하자. [명제 5](#prop5){: data-lid="maas3" }에 의하여 $\mathcal{O}_X(C_0)\cong\mathcal{O}(1)$이고 $C_0^2=0$이다. $\mathcal{L}\subset\mathcal{E}$가 $\deg\mathcal{L}\geq0$인 다른 line subbundle이면 $\mathcal{L}\rightarrow\mathcal{E}/\mathcal{O}_B=\mathcal{O}_B$는 $0$이 아니므로 isomorphism이고, 이는 extension을 split한다. 따라서 $C_0$이 아닌 모든 section의 self-intersection number는 양수이다. 

더 나아가 모든 $m\geq1$에 대하여 $\lvert mC_0\rvert=\{mC_0\}$이다. $\varphi_\ast\mathcal{O}(m)=\Sym^m(\mathcal{E}^\vee)$이므로 $h^0(B,\Sym^m(\mathcal{E}^\vee))=1$임을 보이면 된다. $\mathcal{E}^\vee$ 또한 $\mathcal{O}_B$의 $\mathcal{O}_B$에 의한 split하지 않는 extension이므로, open cover $\{U_i\}$ 위에서 $\mathcal{E}^\vee$의 basis $e,f_i$를 택하여 $e$가 subbundle $\mathcal{O}_B$의 generator이고 $f_j=f_i+a_{ij}e$이며 cocycle $(a_{ij})$의 class $\alpha\in H^1(B,\mathcal{O}_B)$가 $0$이 아니도록 할 수 있다. $\Sym^m(\mathcal{E}^\vee)$의 $0$이 아닌 global section을 $U_i$에서 $\sum_kc_k^{(i)}e^{m-k}f_i^k$로 적고, $c_k^{(i)}\neq0$인 가장 큰 $k$를 택하자. $c_k^{(i)}$는 $i$에 의존하지 않으므로 상수 $c\neq0$이다. $k\geq1$이면 $e^{m-k+1}f_i^{k-1}$의 계수를 비교하여

$$c_{k-1}^{(i)}=c_{k-1}^{(j)}+kca_{ij}$$

를 얻고, 따라서 $kc\alpha=0$이다. 이는 $\alpha\neq0$에 모순이므로 $k=0$이고, global section은 $e^m$의 상수배뿐이다. 

$B\times\mathbb{P}^1$에서는 $C_0^2=0$인 section $B\times\{pt\}$들이 $1$차원의 family를 이루지만, $X$에서 self-intersection number가 $0$인 section은 $C_0$뿐이다. [보조정리 7](#lem7){: data-lid="8hgi7" }에 의하여 $X$와 $B\times\mathbb{P}^1$ 사이의 isomorphism은 fiber를 fiber로 보내고, 따라서 section을 section으로 보낸다. 즉 $X$와 $B\times\mathbb{P}^1$은 [정리 6](#thm6){: data-lid="qgv4a" }의 모든 불변량과 $\Num$의 intersection form, $C_0^2$이 서로 같지만 isomorphic하지 않다. 위의 계산에서 $kc\alpha=0$으로부터 모순을 얻는 데에 표수가 $0$이라는 것이 쓰였다. 
:::

## Singular fiber

마지막으로 fiber가 모두 $\mathbb{P}^1$은 아닌 경우를 본다. 일반적인 fiber가 $\mathbb{P}^1$이면 나머지 fiber는 모두 blowup에서 온다. 

::: 명제 11
$\varphi:X\rightarrow B$가 surface에서 $B$로의 morphism이고 어떤 $p\in B$에 대하여 $F_p\cong\mathbb{P}^1$이라 하자. 그럼 각각의 $t\in B$에 대하여, $F_t\cong\mathbb{P}^1$이거나 $F_t$의 component 가운데 $(-1)$-curve가 존재한다. 
:::
::: 증명
$F_t=\sum_im_iC_i$를 irreducible component들로의 분해라 하자. 식 (1)에 의하여 $\sum_im_i(K_X\cdot C_i)=-2$이므로 어떤 component $C=C_i$는 $K_X\cdot C<0$을 만족한다. 또 $F\cdot C=0$이고, $C$가 아닌 component들과 $C$의 intersection number는 $0$ 이상이므로 $C^2\leq0$이다. $C^2<0$이면 [§Castelnuovo의 contraction 정리, ⁋명제 2](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop2){: data-lid="spsbj" }에 의하여 $C$는 $(-1)$-curve이다. 

$C^2=0$이라 하자. $2p_a(C)-2=K_X\cdot C<0$이므로 $p_a(C)=0$이고, 따라서 $C\cong\mathbb{P}^1$이고 $K_X\cdot C=-2$이다. $X$의 ample divisor $H$를 택하고 $D=(H\cdot F)C-(H\cdot C)F$라 하면 $D\cdot H=0$이고 $D^2=0$이므로, [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 10](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop10){: data-lid="rqx0k" }에 의하여 $D\equiv0$이다. $K_X\cdot D=-2(H\cdot F)+2(H\cdot C)$이므로 $H\cdot F=H\cdot C$이다. 즉 effective divisor $F_t-C$와 $H$의 intersection number가 $0$이므로 $F_t=C\cong\mathbb{P}^1$이다. 
:::

::: 따름정리 12
[명제 11](#prop11){: data-lid="yephd" }의 상황에서, $B$ 위의 geometrically ruled surface $\varphi':X'\rightarrow B$와 $\varphi=\varphi'\circ f$인 birational morphism $f:X\rightarrow X'$이 존재한다. $f$는 정확히 $n=8(1-b)-K_X^2$번의 점의 blowup의 합성이다. 특히 $X$가 $(-1)$-curve를 갖지 않으면 $\varphi:X\rightarrow B$는 geometrically ruled surface이다. 
:::
::: 증명
$\varphi$가 geometrically ruled가 아니면 [명제 11](#prop11){: data-lid="rgwbj" }에 의하여 어떤 fiber $F_t$는 $(-1)$-curve $E$를 포함한다. $E$의 contraction $f_1:X\rightarrow X_1$에 대하여 $\varphi$는 $E$를 한 점으로 보내므로, [§Castelnuovo의 contraction 정리, ⁋명제 6](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop6){: data-lid="twtge" }에 의하여 $\varphi=\varphi_1\circ f_1$인 $\varphi_1:X_1\rightarrow B$가 존재한다. [정리 3](#thm3){: data-lid="8ak9c" }에 의하여 $\mathbb{P}^1$과 isomorphic한 fiber는 무수히 많고, $f_1$은 $F_t$의 바깥에서 isomorphism이므로 $\varphi_1$도 [명제 11](#prop11){: data-lid="3a3c3" }의 가정을 만족한다. $\rho(X_1)=\rho(X)-1$이므로 이 과정은 유한 번 만에 끝나고, 이 때 geometrically ruled surface $X'$을 얻는다. $K_{X'}^2=8(1-b)$이고 점의 blowup마다 $K^2$은 $1$만큼 작아지므로 blowup의 횟수는 $n$이다. 
:::

::: 예시 13
$S\subset\mathbb{P}^3$을 smooth cubic surface, $N\subset S$를 직선이라 하고 $H$를 hyperplane section의 class라 하자. [§Castelnuovo의 contraction 정리, ⁋예시 8](/ko/math/algebraic_surfaces/castelnuovo_contraction#ex8){: data-lid="lr45i" }에서와 같이 $N$을 포함하는 평면들은 morphism $\varphi:S\rightarrow\mathbb{P}^1$을 정의하고, 그 fiber의 class는 $F=H-N$이다. $F\cdot H=3-1=2$이므로 각 fiber는 평면에 놓인 degree $2$의 curve이다. $L$이 $S$에 포함된 직선이면 $L^2=-1$이고 $F^2=0$이므로 $2L$은 fiber가 아니다. 따라서 fiber는 irreducible conic이거나 서로 다른 두 직선의 합 $L+L'$이다. $S$에 포함된 직선은 유한개이므로 ([\[교차이론\] §Hypersurface 위의 직선, ⁋정리 6](/ko/math/intersection_theory/lines_on_hypersurfaces#thm6){: data-lid="3ww3x" }) irreducible인 fiber가 존재하고, 이러한 conic은 $\mathbb{P}^1$이다. 

$L+L'$ 꼴의 fiber에서 $L$을 contract하면 $L'$의 self-intersection number는 $0$이 되고 fiber는 $\mathbb{P}^1$이 된다. 따라서 [따름정리 12](#cor12){: data-lid="r5xtp" }에 의하여 이러한 fiber의 개수는

$$8-K_S^2=8-3=5$$

이다. 한편 $N$이 아닌 직선 $L\subset S$에 대하여 $L\cdot F=1-L\cdot N$이므로, $L$이 어떤 fiber의 component인 것은 $L$이 $N$과 만나는 것과 같다. 즉 $S$의 각 직선은 정확히 $10$개의 다른 직선과 만나고, 이들은 $N$을 포함하는 다섯 평면에 둘씩 놓인다. 
:::

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.  
**[Nag]** M. Nagata, *On self-intersection number of a section on a ruled surface*, Nagoya Mathematical Journal 37 (1970), 191–196.
