---
title: "사교 축약"
description: "사교 축약의 뜻을 설명하고 마스든-와인스타인-마이어 정리를 증명한다. 해밀토니안 G-공간의 축약공간이 사교다양체가 됨을 보이고, 일반값과 쌍대수반 궤도에서의 축약과 복소 사영공간 예시를 다룬다."
excerpt: "마스든-와인스타인-마이어 축약, 축약공간, 쌍대수반 궤도 축약, 복소 사영공간"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/symplectic_reduction
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2026-06-21
weight: 6

published: false

---

대칭성을 가진 역학계는 그 대칭성을 이용해 자유도를 줄일 수 있다. 보존되는 운동량을 고정하고 대칭의 작용으로 나누면, 더 낮은 차원의 새 phase space에서 같은 운동을 기술하게 된다. 이 절차의 사교기하학적 형태가 *사교 축약<sub>symplectic reduction</sub>*이다. 출발점은 [§운동량 사상, ⁋정의 2](/ko/math/symplectic_geometry/moment_map#def2){: data-lid="tc4hf" }의 Hamiltonian $G$-공간 $(M,\omega,G,\mu)$이다. 운동량 사상의 한 값, 가령 $0\in\mathfrak{g}^\ast$을 고정하면 그 fiber $\mu^{-1}(0)$은 $G$-불변인 부분다양체이고, 이를 $G$로 나눈 quotient $\mu^{-1}(0)/G$이 다시 symplectic manifold가 된다는 것이 핵심이다.

이 결과는 1974년 Marsden과 Weinstein, 그리고 독립적으로 Meyer가 증명하였다. 차원을 세어 보면 $\mu^{-1}(0)$은 $M$에서 $\dim G$만큼 낮고 다시 $G$로 나누며 또 $\dim G$만큼 낮아져, 축약공간은 $M$보다 정확히 $2\dim G$만큼 차원이 낮다. 이 짝수만큼의 감소가 사교 구조와 정확히 맞물린다는 점이 정리의 내용이다. 우리는 먼저 $\mu^{-1}(0)$이 smooth manifold임을 보장하는 조건을 정리하고, 그 위에서 symplectic form이 quotient로 잘 내려옴을 선형대수적으로 확인한 뒤, 일반값과 coadjoint orbit에서의 축약을 서술하고 $\mathbb{CP}^n$의 예시로 마무리한다.

## 영점집합의 기하

축약을 시작하려면 우선 $\mu^{-1}(0)$이 smooth 부분다양체여야 한다. 이는 $0$이 운동량 사상의 regular value일 때 보장된다. 다음 보조정리는 regularity 조건을 작용의 자유도로 번역한다.

::: 보조정리 1
$(M,\omega,G,\mu)$가 Hamiltonian $G$-공간이고 $p\in\mu^{-1}(0)$이라 하자. 그럼 미분 $\dd{\mu_p}:T_pM\rightarrow\mathfrak{g}^\ast$의 성질은 점 $p$에서의 작용의 stabilizer와 다음과 같이 대응한다.

$$\ker \dd{\mu_p}=(\mathfrak{g}\cdot p)^{\omega},\qquad \im \dd{\mu_p}=(\mathfrak{g}_p)^{\circ}$$

여기서 $\mathfrak{g}\cdot p=\{X_M(p)\mid X\in\mathfrak{g}\}\subseteq T_pM$은 orbit의 tangent space, $(\,\cdot\,)^{\omega}$은 $\omega_p$에 대한 symplectic complement ([§사교벡터공간, ⁋정의 3](/ko/math/symplectic_geometry/linear_symplectic_geometry#def3){: data-lid="nfbnz" }), $\mathfrak{g}_p=\{X\in\mathfrak{g}\mid X_M(p)=0\}$은 stabilizer의 Lie algebra, $(\mathfrak{g}_p)^{\circ}\subseteq\mathfrak{g}^\ast$은 그 annihilator이다. 특히 $0$이 regular value일 필요충분조건은 모든 $p\in\mu^{-1}(0)$에서 $\mathfrak{g}_p=0$, 즉 작용이 $\mu^{-1}(0)$ 위에서 locally free인 것이다.
:::
::: 증명
각 $X\in\mathfrak{g}$에 대하여, [§운동량 사상, ⁋정의 2](/ko/math/symplectic_geometry/moment_map#def2){: data-lid="qhsg4" }의 조건 1은 $\dd{\mu}^X=\iota_{X_M}\omega$이다. 점 $p$와 tangent vector $v\in T_pM$에서 이를 평가하면

$$\langle \dd{\mu_p}(v),X\rangle=\dd{\mu_p}^X(v)=\omega_p(X_M(p),v)$$

이다. 따라서 $v\in\ker \dd{\mu_p}$일 필요충분조건은 모든 $X\in\mathfrak{g}$에 대해 $\omega_p(X_M(p),v)=0$, 즉 $v$가 모든 orbit tangent vector $X_M(p)$와 $\omega_p$-직교하는 것이다. 이것이 정확히 $v\in(\mathfrak{g}\cdot p)^{\omega}$이므로 $\ker \dd{\mu_p}=(\mathfrak{g}\cdot p)^{\omega}$이다.

Image에 대해서는, 위 식이 말하는 바를 $X$에 대한 linear functional로 보면 $\dd{\mu_p}(v)$는 $X\mapsto\omega_p(X_M(p),v)$이다. 한 원소 $\xi=\dd{\mu_p}(v)$가 어떤 $X\in\mathfrak{g}_p$, 즉 $X_M(p)=0$인 $X$에서 소멸함은 자명하므로 $\im \dd{\mu_p}\subseteq(\mathfrak{g}_p)^{\circ}$이다. 역포함은 차원 계산으로 따라온다. Symplectic form의 nondegeneracy로부터 부분공간 $U=\mathfrak{g}\cdot p$에 대해 $\dim U+\dim U^{\omega}=\dim T_pM$이므로

$$\dim\ker \dd{\mu_p}=\dim(\mathfrak{g}\cdot p)^{\omega}=\dim T_pM-\dim(\mathfrak{g}\cdot p)$$

이고, 한편 $X\mapsto X_M(p)$의 kernel이 $\mathfrak{g}_p$이므로 $\dim(\mathfrak{g}\cdot p)=\dim\mathfrak{g}-\dim\mathfrak{g}_p$이다. 이를 합치면 rank-nullity에 의하여

$$\dim\im \dd{\mu_p}=\dim T_pM-\dim\ker \dd{\mu_p}=\dim(\mathfrak{g}\cdot p)=\dim\mathfrak{g}-\dim\mathfrak{g}_p=\dim(\mathfrak{g}_p)^{\circ}$$

이 되어 $\im \dd{\mu_p}=(\mathfrak{g}_p)^{\circ}$이다.

마지막 주장은 즉시 따라온다. $\dd{\mu_p}$가 surjective, 즉 $0$이 $p$에서 regular일 필요충분조건은 $\im \dd{\mu_p}=\mathfrak{g}^\ast$, 곧 $(\mathfrak{g}_p)^{\circ}=\mathfrak{g}^\ast$이고 이는 $\mathfrak{g}_p=0$과 동치이다. $\mathfrak{g}_p=0$은 stabilizer $G_p$가 discrete임, 즉 작용이 $p$에서 locally free임을 뜻한다.
:::

이 보조정리는 영점집합의 두 가지 기하학적 사실을 한꺼번에 준다. 첫째, $0$이 regular value이면 $\mu^{-1}(0)$은 codimension $\dim G$의 smooth 부분다양체이고 $T_p(\mu^{-1}(0))=\ker \dd{\mu_p}=(\mathfrak{g}\cdot p)^{\omega}$이다. 둘째, 이 tangent space가 orbit tangent space $\mathfrak{g}\cdot p$의 symplectic complement라는 등식 $T_p(\mu^{-1}(0))=(\mathfrak{g}\cdot p)^{\omega}$이 다음 절에서 symplectic form을 내릴 때 결정적으로 쓰인다. 작용이 ($\mu^{-1}(0)$ 위에서) 자유로우면 $\mathfrak{g}_p=0$이므로 regularity는 자동이며, 우리는 앞으로 이 강한 가정 아래에서 작업한다.

등식 $T_p(\mu^{-1}(0))=(\mathfrak{g}\cdot p)^{\omega}$을 symplectic vector space의 언어로 다시 읽으면, $\mu^{-1}(0)$이 *coisotropic* 부분다양체임을 뜻한다. 부분공간 $W\subseteq T_pM$이 coisotropic이라는 것은 $W^{\omega}\subseteq W$인 것인데 ([§사교벡터공간, ⁋정의 3](/ko/math/symplectic_geometry/linear_symplectic_geometry#def3){: data-lid="qw26k" }), $W=T_p(\mu^{-1}(0))$에 대하여 $W^{\omega}=\bigl((\mathfrak{g}\cdot p)^{\omega}\bigr)^{\omega}=\mathfrak{g}\cdot p$이고, $p\in\mu^{-1}(0)$에서 각 $X_M(p)$이 $\mu^{-1}(0)$에 접하므로 ($G$가 $\mu^{-1}(0)$을 보존하기 때문) $\mathfrak{g}\cdot p\subseteq T_p(\mu^{-1}(0))=W$이다. 즉 영점집합의 사교수직방향이 정확히 orbit 방향이며, 이것이 quotient를 취해 symplectic form을 회복할 수 있게 하는 구조적 이유이다.

## Marsden-Weinstein-Meyer 정리

이제 symplectic form을 quotient로 내리기 위해, 우선 quotient가 언제 manifold가 되는지를 정리하자. Lie group $G$의 manifold $Z$ 위의 smooth action이 *proper*하다는 것은 함수

$$G\times Z\rightarrow Z\times Z,\qquad(g,p)\mapsto(g\cdot p,p)$$

가 proper map인 것, 즉 임의의 compact set의 inverse image가 compact인 것이다. $G$가 compact이면 모든 smooth action은 proper하다. $K\subseteq Z\times Z$가 compact이고 둘째 성분으로의 projection에 의한 $K$의 image를 $K_2$라 하면, $K$의 inverse image는 compact set $G\times K_2$의 closed subset이기 때문이다.

우리는 다음의 *quotient manifold theorem*을 증명 없이 받아들인다. $G$가 $Z$ 위에 smooth하고 자유롭고 proper하게 작용하면, quotient space $Z/G$는 projection $\pi:Z\rightarrow Z/G$가 submersion이 되도록 하는 manifold 구조를 유일하게 가지며, 그 차원은 $\dim Z-\dim G$이다. 뿐만 아니라 $\pi$는 principal $G$-bundle이다. 즉 $Z/G$의 각 점은 적당한 열린근방 $V$를 가져, $V$로의 projection과 호환되고 $G$-equivariant인 diffeomorphism $\pi^{-1}(V)\cong V\times G$가 존재한다. 여기서 $G$는 $V\times G$의 둘째 성분에 left translation으로 작용한다. 특히 $\ker\dd{\pi_p}$는 $p$를 지나는 orbit의 tangent space $\mathfrak{g}\cdot p$이다.

이를 $Z=\mu^{-1}(0)$에 적용할 때 우리가 할 일은 $\mu^{-1}(0)$ 위로 당겨 온 symplectic form $\iota^\ast\omega$이 이 사영을 통해 밑공간의 형식으로 유일하게 내려옴을 보이는 것이다. 여기서 $\iota:\mu^{-1}(0)\hookrightarrow M$은 포함사상이다.

::: 정리 2 (Marsden-Weinstein-Meyer)
$(M,\omega,G,\mu)$를 Hamiltonian $G$-공간이라 하고, $G$가 compact Lie group이며 $0\in\mathfrak{g}^\ast$이 $\mu$의 regular value라 하자. 또 $G$가 $\mu^{-1}(0)$ 위에 자유롭게 작용한다고 하자. 그럼 *축약공간<sub>reduced space</sub>*

$$M /\!\!/ G:=\mu^{-1}(0)/G$$

은 smooth manifold이며, 유일한 symplectic form $\omega_{\mathrm{red}}$을 가져 사영 $\pi:\mu^{-1}(0)\rightarrow M /\!\!/ G$과 포함 $\iota:\mu^{-1}(0)\hookrightarrow M$에 대해

$$\pi^\ast\omega_{\mathrm{red}}=\iota^\ast\omega$$

가 성립한다. 그 차원은

$$\dim M /\!\!/ G=\dim M-2\dim G$$

이다.
:::
::: 증명
$Z=\mu^{-1}(0)$으로 적는다. $0$이 regular value이므로 $Z$은 codimension $\dim\mathfrak{g}^\ast=\dim G$의 smooth 부분다양체이고, [보조정리 1](#lem1){: data-lid="vpu77" }에 의하여 $T_pZ=(\mathfrak{g}\cdot p)^{\omega}$이다. $G$가 compact이고 $Z$ 위에 자유롭게 작용하므로 작용은 proper하며, 따라서 위의 quotient manifold theorem에 의해 $M /\!\!/ G=Z/G$은 smooth manifold이고 $\pi:Z\rightarrow Z/G$은 smooth submersion (principal $G$-bundle)이다. 자유로운 작용은 $\mathfrak{g}_p=0$을 주므로 $\dim(\mathfrak{g}\cdot p)=\dim\mathfrak{g}=\dim G$이고

$$\dim Z/G=\dim Z-\dim G=(\dim M-\dim G)-\dim G=\dim M-2\dim G$$

이다.

이제 symplectic form을 내린다. 점 $p\in Z$에서 $\dd{\pi_p}:T_pZ\rightarrow T_{\pi(p)}(Z/G)$은 surjective이고 그 kernel은 정확히 fiber의 tangent space, 곧 orbit 방향 $\mathfrak{g}\cdot p$이다. 밑공간의 형식을 정의하려면, 두 벡터 $\bar{u},\bar{v}\in T_{\pi(p)}(Z/G)$에 대해 이를 $u,v\in T_pZ$로 들어 올려

$$(\omega_{\mathrm{red}})_{\pi(p)}(\bar{u},\bar{v}):=\omega_p(u,v)$$

으로 두면 된다. 이것이 잘 정의됨을 보이려면 (i) 들어 올림의 선택에 무관함과 (ii) 점 $p$를 같은 orbit 안에서 옮겨도 같은 값이 나옴을 확인해야 한다.

(i) 들어 올림은 $\ker \dd{\pi_p}=\mathfrak{g}\cdot p$만큼의 모호함을 가진다. $u$를 $u+X_M(p)$로 ($X\in\mathfrak{g}$) 바꾸어도 값이 변하지 않음은

$$\omega_p(X_M(p),v)=\langle \dd{\mu_p}(v),X\rangle=0$$

에서 나온다. 마지막 등식은 $v\in T_pZ=\ker \dd{\mu_p}$이기 때문이다. $v$에 대해서도 같으므로 $\omega_p(u,v)$은 들어 올림의 선택에 무관하다. 즉 $\iota^\ast\omega$은 orbit 방향으로 퇴화하며, 이는 $T_pZ=(\mathfrak{g}\cdot p)^{\omega}$, 곧 $\mathfrak{g}\cdot p$이 $\iota^\ast\omega$의 kernel임과 정확히 같은 말이다.

(ii) $G$가 $\omega$를 보존하고 ($\psi_g^\ast\omega=\omega$) $Z$을 보존하므로 $\psi_g^\ast(\iota^\ast\omega)=\iota^\ast\omega$이다. 따라서 $p$를 $g\cdot p$로 옮기고 들어 올림을 $\dd{\psi_g}$로 옮기면 같은 값을 준다. (i)과 (ii)에 의해 $\omega_{\mathrm{red}}$은 $Z/G$ 위에 well-defined이고, $\pi$의 local section $s$에 대하여 $\omega_{\mathrm{red}}=s^\ast(\iota^\ast\omega)$이므로 smooth $2$-form이다. 또 구성상 $\pi^\ast\omega_{\mathrm{red}}=\iota^\ast\omega$이며 이 조건이 $\omega_{\mathrm{red}}$을 유일하게 결정한다 ($\pi^\ast$이 injective이므로).

마지막으로 $\omega_{\mathrm{red}}$이 symplectic form, 즉 closed이고 nondegenerate임을 보인다.

*Closedness.* $\pi^\ast(\dd{\omega_{\mathrm{red}}})=\dd{(\pi^\ast\omega_{\mathrm{red}})}=\dd{(\iota^\ast\omega)}=\iota^\ast(\dd{\omega})=0$이고, $\pi^\ast$이 injective이므로 $\dd{\omega_{\mathrm{red}}}=0$이다.

*Nondegeneracy.* $\bar{u}\in T_{\pi(p)}(Z/G)$이 모든 $\bar{v}$에 대해 $(\omega_{\mathrm{red}})_{\pi(p)}(\bar{u},\bar{v})=0$이라 하자. 들어 올림 $u\in T_pZ$을 택하면 모든 $v\in T_pZ$에 대해 $\omega_p(u,v)=0$이므로 $u\in(T_pZ)^{\omega}$이다. 그런데 $T_pZ=(\mathfrak{g}\cdot p)^{\omega}$이므로 $(T_pZ)^{\omega}=\mathfrak{g}\cdot p$이고, 따라서 $u\in\mathfrak{g}\cdot p=\ker \dd{\pi_p}$이다. 즉 $\bar{u}=\dd{\pi_p}(u)=0$이므로 $\omega_{\mathrm{red}}$은 nondegenerate이다.
:::

축약공간의 표기 $M /\!\!/ G$은 사교 몫임을 강조하는 기호로, 단순한 위상적 몫 $M/G$과 구별된다. 위 증명에서 symplectic form이 내려올 수 있었던 두 기둥은 [보조정리 1](#lem1){: data-lid="rqhea" }의 등식 $T_pZ=(\mathfrak{g}\cdot p)^{\omega}$이다. 이 한 등식이 (i)에서는 $\iota^\ast\omega$의 퇴화방향이 정확히 orbit 방향임을, nondegeneracy에서는 그 퇴화방향을 quotient로 죽이고 나면 남는 형식이 nondegenerate임을 동시에 보장한다. Coisotropic 부분다양체를 그 null 방향으로 나누어 symplectic manifold를 얻는 이 절차는 *coisotropic reduction*이라는 더 일반적인 구성의 특수한 경우이다.

::: 참고 3
정리의 가정은 결론을 위한 충분조건일 뿐 최선은 아니다. $G$의 compactness는 작용이 proper함을 보장하기 위한 것이며, $G$가 noncompact이더라도 작용이 $\mu^{-1}(0)$ 위에서 자유롭고 proper하기만 하면 같은 결론이 성립한다. 자유로운 작용 대신 단지 locally free인 경우에는 $0$이 여전히 regular value여서 $\mu^{-1}(0)$은 매끄럽지만 quotient $\mu^{-1}(0)/G$은 smooth manifold가 아니라 *orbifold*, 즉 국소적으로 유클리드 공간의 열린집합을 finite group의 작용으로 나눈 꼴의 공간이 될 수 있으며, $\omega_{\mathrm{red}}$은 orbifold 위의 symplectic form으로 살아남는다. Stabilizer가 더 큰 일반적인 경우의 축약공간은 여러 차원의 symplectic manifold들의 분리합집합으로 나누어지는 공간이며, 이를 *stratified symplectic space*라 부른다.
:::

## 일반값과 coadjoint orbit에서의 축약

운동량 사상의 값으로 $0$이 아니라 임의의 $\xi\in\mathfrak{g}^\ast$을 고를 수도 있다. 그러나 $G$가 nonabelian이면 fiber $\mu^{-1}(\xi)$은 일반적으로 $G$-불변이 아니다. Equivariance ([§운동량 사상, ⁋정의 2](/ko/math/symplectic_geometry/moment_map#def2){: data-lid="vqnal" }의 조건 2)에 의해 $\mu(g\cdot p)=\Ad_g^\ast\mu(p)$이므로, $g\cdot p$이 다시 $\mu^{-1}(\xi)$에 들려면 $\Ad_g^\ast\xi=\xi$, 즉 $g$이 $\xi$의 stabilizer $G_\xi$에 속해야 한다. 따라서 $\mu^{-1}(\xi)$을 보존하는 것은 전체 $G$이 아니라 subgroup $G_\xi$이다.

::: 정의 4
$(M,\omega,G,\mu)$를 Hamiltonian $G$-공간, $\xi\in\mathfrak{g}^\ast$을 $\mu$의 regular value라 하고, $G_\xi=\{g\in G\mid\Ad_g^\ast\xi=\xi\}$을 $\xi$의 coadjoint stabilizer라 하자. $G_\xi$이 $\mu^{-1}(\xi)$ 위에 자유롭고 proper하게 작용할 때, $\xi$에서의 *축약공간*을

$$M /\!\!/_{\!\xi}\, G:=\mu^{-1}(\xi)/G_\xi$$

으로 정의한다.
:::

이 정의에서 $\xi=0$이면 $\Ad_g^\ast 0=0$이 모든 $g$에 대해 성립하므로 $G_0=G$이고, 따라서 $M /\!\!/_{\!0}\,G=M /\!\!/ G$은 [정리 2](#thm2){: data-lid="hzrzx" }의 축약공간으로 환원된다. $G$가 abelian, 가령 torus이면 coadjoint 작용이 자명하여 모든 $\xi$에 대해 $G_\xi=G$이므로, abelian group에 대해서는 임의의 regular value $\xi$에서 곧바로 $\mu^{-1}(\xi)/G$을 취할 수 있다. 일반적인 $\xi$에서의 축약이 다시 symplectic manifold임은 다음과 같이 $0$에서의 축약으로 환원된다.

::: 명제 5
[정의 4](#def4){: data-lid="lg6qa" }의 가정 아래 축약공간 $M /\!\!/_{\!\xi}\,G=\mu^{-1}(\xi)/G_\xi$은 자연스러운 symplectic form을 갖는 smooth manifold이며, 그 차원은

$$\dim M /\!\!/_{\!\xi}\, G=\dim M-\dim G-\dim G_\xi$$

이다. 더 나아가, $\mathcal{O}_\xi=\{\Ad_g^\ast\xi\mid g\in G\}\subseteq\mathfrak{g}^\ast$을 $\xi$을 지나는 coadjoint orbit이라 하면

$$M /\!\!/_{\!\xi}\, G\cong\mu^{-1}(\mathcal{O}_\xi)/G$$

이다.
:::
::: 증명
Subgroup $G_\xi\subseteq G$은 Lie subgroup이고 그 Lie algebra는 $\mathfrak{g}_\xi=\{X\in\mathfrak{g}\mid\ad_X^\ast\xi=0\}$이다. $\mu$을 $\mu^{-1}(\xi)$의 근방에서 affine 평행이동하여 생각하면 $\xi$을 regular value로 갖는 상황은 국소적으로 $0$을 regular value로 갖는 상황과 같으므로, $\mu^{-1}(\xi)$은 codimension $\dim G$의 smooth 부분다양체이다.

이제 $G_\xi$-작용에 대한 운동량 사상을 만든다. 포함 $\mathfrak{g}_\xi\hookrightarrow\mathfrak{g}$의 dual restriction $r:\mathfrak{g}^\ast\rightarrow\mathfrak{g}_\xi^\ast$을 합성한 $\mu_\xi:=r\circ(\mu-\xi):M\rightarrow\mathfrak{g}_\xi^\ast$은 $G_\xi$-작용의 운동량 사상이고, $\mu^{-1}(\xi)\subseteq\mu_\xi^{-1}(0)$이다. $\mu^{-1}(\xi)$ 위에서 $G_\xi$이 자유롭고 proper하게 작용하므로 [정리 2](#thm2){: data-lid="p2f2w" }의 증명과 동일한 논법을 적용할 수 있고, 남은 것은 $T_p(\mu^{-1}(\xi))$의 $\omega_p$에 대한 퇴화방향이 정확히 $\mathfrak{g}_\xi\cdot p$임을 확인하는 일이다. [보조정리 1](#lem1){: data-lid="y6de9" }의 kernel 계산은 $\mu(p)$의 값과 무관하게 성립하므로 $T_p(\mu^{-1}(\xi))=\ker \dd{\mu_p}=(\mathfrak{g}\cdot p)^{\omega}$이고, 따라서 그 퇴화방향은 $(\mathfrak{g}\cdot p)^{\omega}\cap\bigl((\mathfrak{g}\cdot p)^{\omega}\bigr)^{\omega}=(\mathfrak{g}\cdot p)^{\omega}\cap\mathfrak{g}\cdot p$이다. 한편 equivariance를 $X\in\mathfrak{g}$ 방향으로 미분하면 $\dd{\mu_p}(X_M(p))=-\ad_X^\ast\xi$이므로 $X_M(p)$이 $\ker \dd{\mu_p}$에 속할 필요충분조건은 $X\in\mathfrak{g}_\xi$이고, 이 교집합은 정확히 $\mathfrak{g}_\xi\cdot p$이다. 그럼 symplectic form이 quotient $\mu^{-1}(\xi)/G_\xi$으로 내려온다. 차원은

$$\dim\mu^{-1}(\xi)/G_\xi=(\dim M-\dim G)-\dim G_\xi$$

이다.

이제 $\mu^{-1}(\xi)/G_\xi\cong\mu^{-1}(\mathcal{O}_\xi)/G$을 보이자. Equivariance에 의해 $G$이 $\mu^{-1}(\mathcal{O}_\xi)$을 보존하고, $\xi$이 regular value이므로 $\mathcal{O}_\xi$의 각 점도 regular value이다. 따라서 $\mu$의 미분이 surjective인 점들의 열린집합 $W\subseteq M$은 $\mu^{-1}(\mathcal{O}_\xi)$을 포함한다. 한편 $gG_\xi\mapsto\Ad_g^\ast\xi$로 정의된 $j:G/G_\xi\rightarrow\mathfrak{g}^\ast$은 image가 $\mathcal{O}_\xi$인 injective immersion이고, 이를 통해 $\mathcal{O}_\xi$에 $G/G_\xi$의 smooth 구조를 준다. $W$ 위에서 $\mu$가 submersion이므로 $(p,x)\mapsto\mu(p)-j(x)$ 또한 $W\times G/G_\xi$ 위에서 submersion이고, [\[미분다양체\] §음함수 정리, ⁋따름정리 4](/ko/math/manifolds/implicit_function_theorem#cor4){: data-lid="o2cla" }에 의해

$$P=\{(p,x)\in W\times G/G_\xi\mid\mu(p)=j(x)\}$$

는 manifold이다. $j$가 injective이므로 첫째 성분으로의 projection $P\rightarrow M$은 injective이고 그 image는 $\mu^{-1}(\mathcal{O}_\xi)$이다. 또 $(0,w)\in T_{(p,x)}P$이면 $\dd{j}(w)=0$이고 $j$가 immersion이므로 $w=0$이다. 즉 $P\rightarrow M$은 injective immersion이고, 이를 통해 $\mu^{-1}(\mathcal{O}_\xi)$은 $M$의 immersed submanifold이다. 이 때 $\mu:\mu^{-1}(\mathcal{O}_\xi)\rightarrow\mathcal{O}_\xi$은 $P$의 둘째 성분으로의 projection이므로 smooth이다. ($G$가 compact이면 이들은 embedded submanifold이다.) 한편 $G\times\mu^{-1}(\xi)$을 $G_\xi$의 작용 $h\cdot(g,p)=(gh^{-1},h\cdot p)$로 나눈 것을 $G\times_{G_\xi}\mu^{-1}(\xi)$이라 하고, 다음의 $G$-equivariant smooth morphism

$$\Phi:G\times_{G_\xi}\mu^{-1}(\xi)\rightarrow\mu^{-1}(\mathcal{O}_\xi),\qquad[g,p]\mapsto g\cdot p$$

을 생각하자. 임의의 $q\in\mu^{-1}(\mathcal{O}_\xi)$에 대해 $\mu(q)=\Ad_g^\ast\xi$인 $g$이 존재하여 $g^{-1}\cdot q\in\mu^{-1}(\xi)$이므로 $\Phi$는 전사이다. 또 $p,p'\in\mu^{-1}(\xi)$에 대해 $g\cdot p=g'\cdot p'$이면 $h=g'^{-1}g$은 $h\cdot p=p'$을 만족하므로 $h\in G_\xi$이고, $[g,p]=[g'h,p]=[g',h\cdot p]=[g',p']$이므로 $\Phi$는 단사이다. 마지막으로 principal $G_\xi$-bundle $G\rightarrow G/G_\xi\cong\mathcal{O}_\xi$의 local section $s$를 택하면 $\Phi$의 역함수는

$$q\mapsto\bigl[s(\mu(q)),s(\mu(q))^{-1}\cdot q\bigr]$$

으로 적히므로 smooth이고, 따라서 $\Phi$는 $G$-equivariant diffeomorphism이다. $G_\xi$이 $\mu^{-1}(\xi)$ 위에 자유롭고 proper하게 작용하므로 $G$ 또한 $G\times_{G_\xi}\mu^{-1}(\xi)$ 위에 자유롭고 proper하게 작용하며, 그 quotient는 $\mu^{-1}(\xi)/G_\xi$이다. 그러므로 $\Phi$의 양변을 $G$로 나누면 원하는 diffeomorphism을 얻는다.
:::

동형 $M /\!\!/_{\!\xi}\,G\cong\mu^{-1}(\mathcal{O}_\xi)/G$은 일반값에서의 축약을 다시 $G$ 전체에 대한 quotient로 보는 관점을 준다. 이를 $0$에서의 축약으로 적기 위해 coadjoint orbit $\mathcal{O}_\xi$ 자체가 Hamiltonian $G$-공간임을 보자. $X\in\mathfrak{g}$에 대하여 coadjoint action의 fundamental vector field를 $X_{\mathfrak{g}^\ast}$라 하면 $\langle X_{\mathfrak{g}^\ast}(\eta),Y\rangle=-\langle\eta,[X,Y]\rangle$이고, $\eta\in\mathcal{O}_\xi$에서 $T_\eta\mathcal{O}_\xi$는 이러한 $X_{\mathfrak{g}^\ast}(\eta)$들로 이루어진다. $\mathcal{O}_\xi$ 위의 *Kirillov-Kostant-Souriau form*을

$$\omega^{\mathcal{O}}_\eta\bigl(X_{\mathfrak{g}^\ast}(\eta),Y_{\mathfrak{g}^\ast}(\eta)\bigr)=\langle\eta,[X,Y]\rangle$$

으로 정의한다. 우변은 $-\langle X_{\mathfrak{g}^\ast}(\eta),Y\rangle$이고 $X,Y$에 대해 antisymmetric이므로 $X_{\mathfrak{g}^\ast}(\eta)$와 $Y_{\mathfrak{g}^\ast}(\eta)$에만 의존하며, 이것이 모든 $Y$에 대해 $0$이면 $X_{\mathfrak{g}^\ast}(\eta)=0$이므로 $\omega^{\mathcal{O}}$는 nondegenerate이다. $\Ad_g$가 Lie bracket을 보존하므로 $\omega^{\mathcal{O}}$는 $G$-invariant이고, 따라서 smooth이다. Inclusion $\mathcal{O}_\xi\hookrightarrow\mathfrak{g}^\ast$를 $\nu(\eta)=\eta$로 적으면

$$\dd{\nu}^X\bigl(Y_{\mathfrak{g}^\ast}(\eta)\bigr)=\langle Y_{\mathfrak{g}^\ast}(\eta),X\rangle=-\langle\eta,[Y,X]\rangle=\langle\eta,[X,Y]\rangle=(\iota_{X_{\mathfrak{g}^\ast}}\omega^{\mathcal{O}})\bigl(Y_{\mathfrak{g}^\ast}(\eta)\bigr)$$

이므로 $\dd{\nu}^X=\iota_{X_{\mathfrak{g}^\ast}}\omega^{\mathcal{O}}$이다. 또 invariance와 Cartan 공식에 의하여

$$\iota_{X_{\mathfrak{g}^\ast}}\dd{\omega^{\mathcal{O}}}=\mathcal{L}_{X_{\mathfrak{g}^\ast}}\omega^{\mathcal{O}}-\dd{(\iota_{X_{\mathfrak{g}^\ast}}\omega^{\mathcal{O}})}=-\dd{(\dd{\nu}^X)}=0$$

이고 $X_{\mathfrak{g}^\ast}$들이 각 점에서 tangent space를 생성하므로 $\dd{\omega^{\mathcal{O}}}=0$이다. 따라서 $\omega^{\mathcal{O}}$는 symplectic form이고, inclusion $\nu$는 그 운동량 사상이다.

이제 $\mathcal{O}_\xi^{-}$을 symplectic form $-\omega^{\mathcal{O}}$를 준 orbit이라 하면, 위의 계산에 의해 그 운동량 사상은 $\eta\mapsto-\eta$이다. [§운동량 사상, ⁋명제 6](/ko/math/symplectic_geometry/moment_map#prop6){: data-lid="p4cp2" }의 $G\times G$-작용을 대각 $G$로 제한하면 운동량 사상은 두 성분의 합이 되므로, $M\times\mathcal{O}_\xi^{-}$ 위의 대각 $G$-작용의 운동량 사상은 $(p,\eta)\mapsto\mu(p)-\eta$이다. 그 영점집합은 [명제 5](#prop5){: data-lid="7j81b" }의 증명에서 본 $P$와 같으므로 $p\mapsto(p,\mu(p))$를 통해 $\mu^{-1}(\mathcal{O}_\xi)$과 같고, 이를 $G$로 나눈 것이 $\mu^{-1}(\mathcal{O}_\xi)/G$이다. 즉 $\xi$에서의 축약은 $M\times\mathcal{O}_\xi^{-}$을 $0$에서 축약한 것과 같으며, 이를 *shifting trick*이라 부른다. 두 축약공간의 symplectic form도 같다. $i:\mu^{-1}(\xi)\rightarrow M\times\mathcal{O}_\xi^{-}$을 $p\mapsto(p,\xi)$라 하면 $i$가 quotient에 유도하는 diffeomorphism이 [명제 5](#prop5){: data-lid="jxy9w" }의 동형이고, $i$의 둘째 성분은 상수이므로 $M\times\mathcal{O}_\xi^{-}$의 symplectic form의 $i$에 의한 pullback은 $\omega$를 $\mu^{-1}(\xi)$로 제한한 것이다. 그런데 $\mu^{-1}(\xi)/G_\xi$의 symplectic form은 $\mu^{-1}(\xi)$로의 pullback이 $\omega$의 제한과 같다는 것으로 결정되므로, 두 form은 이 diffeomorphism에 의해 서로 옮겨진다. 이로써 임의 값에서의 축약이 [정리 2](#thm2){: data-lid="bjnuo" }의 영점 축약으로 환원된다.

## 복소 사영공간

가장 투명한 예시는 $\mathbb{C}^{n+1}$ 위의 대각 원작용을 축약하여 $\mathbb{CP}^n$을 얻는 것이다. 이 예시는 [§운동량 사상, ⁋예시 8](/ko/math/symplectic_geometry/moment_map#ex8){: data-lid="s44j8" } 뒤에서 언급한 $S^{2n+1}$ 위 제약과 대각 $S^1$ quotient가 정확히 사교 축약임을 확인해 준다.

::: 예시 6
$M=\mathbb{C}^{n+1}$에 좌표 $z_j=x_j+iy_j$ ($j=0,1,\ldots,n$)와 symplectic form $\omega=\sum_{j=0}^n \dd{x_j}\wedge \dd{y_j}$을 주자 ([§운동량 사상, ⁋예시 8](/ko/math/symplectic_geometry/moment_map#ex8){: data-lid="t8gbn" }). $G=S^1$이 모든 좌표에 동시에 작용하는 *대각* 회전

$$t\cdot(z_0,\ldots,z_n)=(e^{2\pi it}z_0,\ldots,e^{2\pi it}z_n)$$

을 생각한다. 이는 예시 8의 $T^{n+1}$-작용을 대각 $S^1$로 제한한 것이므로 Hamiltonian 작용이고, 예시 8의 계산을 대각 generator $X=(1,\ldots,1)\in\mathbb{R}^{n+1}=\mathfrak{t}$에 적용하면 운동량 사상은

$$\mu(z)=-\pi\sum_{j=0}^n\lvert z_j\rvert^2+c$$

의 꼴이며, 상수 $c$을 [§운동량 사상, ⁋명제 4](/ko/math/symplectic_geometry/moment_map#prop4){: data-lid="fq1pz" }의 자유도를 써서 적절히 택하면

$$\mu(z)=-\pi\Bigl(\sum_{j=0}^n\lvert z_j\rvert^2-1\Bigr)$$

로 normalize할 수 있다. 그럼 영점집합은

$$\mu^{-1}(0)=\Bigl\{z\in\mathbb{C}^{n+1}:\sum_{j=0}^n\lvert z_j\rvert^2=1\Bigr\}=S^{2n+1}$$

으로 단위 구면이다. $z=0$은 영점집합에 없으므로 그 위에서 $\dd{\mu}$은 처처에서 nonzero, 즉 $0$은 regular value이고, $S^1$이 구면 위에 자유롭게 (그리고 compact이므로 proper하게) 작용한다. 따라서 [정리 2](#thm2){: data-lid="qunz2" }의 가정이 모두 충족된다.

축약공간은

$$\mathbb{C}^{n+1} /\!\!/ S^1=S^{2n+1}/S^1=\mathbb{CP}^n$$

으로, 대각 $S^1$로 나눈 구면은 정의에 의해 complex projective space이다. 차원은 $\dim\mathbb{C}^{n+1}-2\dim S^1=2(n+1)-2=2n$으로 $\mathbb{CP}^n$의 실차원과 일치한다. 정리가 주는 symplectic form은 $\omega_{\mathrm{red}}=\frac{i}{2}\partial\bar{\partial}\log\lVert z\rVert^2$으로, [\[복소기하학\] §Kähler manifold, ⁋예시 8](/ko/math/complex_geometry/kahler_manifolds#ex8){: data-lid="due0a" }의 *Fubini-Study form* $\omega_{\mathrm{FS}}=\frac{i}{2\pi}\partial\bar{\partial}\log\lVert z\rVert^2$의 상수배이다. $\int_{\mathbb{CP}^1}\omega_{\mathrm{FS}}=1$인 반면 $\int_{\mathbb{CP}^1}\omega_{\mathrm{red}}$의 값은 원주율이다. 등식 $\pi^\ast\omega_{\mathrm{red}}=\iota^\ast\omega$은 구면 위로 당겨 온 표준형식이 Hopf projection $\pi:S^{2n+1}\rightarrow\mathbb{CP}^n$을 통해 이 form으로 내려옴을 말한다.

이를 확인하기 위해 $\rho=\lVert z\rVert^2=\sum_jz_j\bar{z}_j$라 하자. $z_i\neq0$인 곳에서 $\partial\bar{\partial}\log\lvert z_i\rvert^2=0$이므로, $\mathbb{CP}^n$ 위의 form $\frac{i}{2}\partial\bar{\partial}\log\lVert z\rVert^2$을 $\mathbb{C}^{n+1}\setminus\{0\}$으로 pullback한 것은 다음의 식

$$\frac{i}{2}\partial\bar{\partial}\log\rho=\frac{i}{2}\left(\frac{\partial\bar{\partial}\rho}{\rho}-\frac{\partial\rho\wedge\bar{\partial}\rho}{\rho^2}\right),\qquad\partial\bar{\partial}\rho=\sum_{j=0}^n\dd{z_j}\wedge\dd{\bar{z}_j}$$

으로 주어진다. 구면 위에서 $\rho=1$이므로 $\iota^\ast(\partial\rho+\bar{\partial}\rho)=\iota^\ast\dd{\rho}=0$, 즉 $\iota^\ast\bar{\partial}\rho=-\iota^\ast\partial\rho$이고, 따라서 $\iota^\ast(\partial\rho\wedge\bar{\partial}\rho)=0$이다. 그러므로 이 form을 $S^{2n+1}$로 pullback한 것은

$$\iota^\ast\Bigl(\frac{i}{2}\sum_{j=0}^n\dd{z_j}\wedge\dd{\bar{z}_j}\Bigr)=\iota^\ast\Bigl(\sum_{j=0}^n\dd{x_j}\wedge\dd{y_j}\Bigr)=\iota^\ast\omega$$

이고, [정리 2](#thm2){: data-lid="29qfj" }의 유일성에 의해 이 form이 $\omega_{\mathrm{red}}$이다.
:::

이 예시는 [§운동량 사상, ⁋예시 8](/ko/math/symplectic_geometry/moment_map#ex8){: data-lid="yoe6c" } 뒤에서 윤곽만 그렸던 절차를 사교 축약의 언어로 완성한다. 거기서는 $T^{n+1}$ 작용에서 대각 $S^1$을 나눈 뒤 남은 $T^n=T^{n+1}/S^1$의 운동량 다면체가 단체가 된다고 하였다. 이를 증명하자. $T^{n+1}$의 작용은 대각 $S^1$의 작용과 commute하고 $S^{2n+1}$을 보존하므로 $\mathbb{CP}^n$ 위의 작용으로 내려가고, 대각 $S^1$은 자명하게 작용한다. $T^{n+1}/S^1$의 각 원소는 첫 좌표가 $0$인 representative를 유일하게 가지므로, 이는 $T^n$의 작용

$$(t_1,\ldots,t_n)\cdot[z_0:z_1:\cdots:z_n]=[z_0:e^{2\pi it_1}z_1:\cdots:e^{2\pi it_n}z_n]$$

이다. $j=1,\ldots,n$에 대하여 $T^n$의 $j$번째 표준 generator $e_j$의 $S^{2n+1}$ 위에서의 fundamental vector field를 $X_j$, $\mathbb{CP}^n$ 위에서의 fundamental vector field를 $\bar{X}_j$라 하면 $\dd{\pi}(X_j)=\bar{X}_j$이다. $S^{2n+1}$ 위의 함수 $-\pi\lvert z_j\rvert^2$은 대각 $S^1$에 불변이므로 $\pi^\ast\bar{\mu}_j=-\pi\lvert z_j\rvert^2$인 smooth function $\bar{\mu}_j$가 $\mathbb{CP}^n$ 위에 존재한다. 여기서 $\pi^\ast$는 projection에 의한 pullback이고 $-\pi\lvert z_j\rvert^2$의 $\pi$는 원주율이다. 그럼 예시 8의 계산과 $\pi^\ast\omega_{\mathrm{red}}=\iota^\ast\omega$에 의해

$$\pi^\ast\dd{\bar{\mu}_j}=\iota^\ast\bigl(-\pi\dd{\lvert z_j\rvert^2}\bigr)=\iota_{X_j}(\iota^\ast\omega)=\iota_{X_j}(\pi^\ast\omega_{\mathrm{red}})=\pi^\ast(\iota_{\bar{X}_j}\omega_{\mathrm{red}})$$

이고, $\pi^\ast$이 injective이므로 $\dd{\bar{\mu}_j}=\iota_{\bar{X}_j}\omega_{\mathrm{red}}$이다. 각각의 $\lvert z_j\rvert^2$은 $T^n$의 작용에 불변이고 $T^n$의 coadjoint action은 자명하므로 $\bar{\mu}=(\bar{\mu}_1,\ldots,\bar{\mu}_n)$은 $T^n$-작용의 운동량 사상이다. $\sum_{j=0}^n\lvert z_j\rvert^2=1$에서 $\lvert z_0\rvert^2=1-\sum_{j=1}^n\lvert z_j\rvert^2$은 $0$ 이상이라는 조건만을 주므로, $\bar{\mu}$의 image는 단체 $\{(a_1,\ldots,a_n)\mid a_j\geq0, \sum_ja_j\leq1\}$에 원주율의 $-1$배를 곱한 것이다.

더 일반적으로, 원작용을 $\pi$보다 작은 운동량 값 $\xi$에서 축약하면 구면의 반지름이 바뀌어 Fubini-Study form이 상수배만큼 재조정된 $\mathbb{CP}^n$을 얻으며, 이렇게 운동량 값을 변화시키며 얻는 축약공간들의 족이 사교 축약을 토릭 기하 및 기하학적 불변식론과 잇는 다리가 된다.

::: 참고 7
사교 축약은 [§운동량 사상, ⁋명제 3](/ko/math/symplectic_geometry/moment_map#prop3){: data-lid="385so" }와 같은 뿌리에서 나온 쌍둥이 절차이다. Noether 정리가 대칭성으로부터 보존량 $\mu$을 얻어 그 값을 고정하는 것이라면, 사교 축약은 그렇게 고정한 등위면 $\mu^{-1}(\xi)$ 위에서 대칭의 작용으로 나누어 자유도를 실제로 제거하는 것이다. $G$-invariant Hamiltonian $H$은 $\mu^{-1}(\xi)$ 위로 제한되고 다시 축약공간 $M /\!\!/_{\!\xi}\,G$ 위의 함수 $H_{\mathrm{red}}$으로 내려오며, $M$ 위의 $H$-흐름은 정확히 축약공간 위의 $H_{\mathrm{red}}$-흐름으로 사영된다. 실제로 $\mu$가 $X_H$를 따라 일정하므로 $X_H$는 $\mu^{-1}(\xi)$에 접하고, $\mu^{-1}(\xi)$의 tangent vector $v$에 대하여 $\omega_{\mathrm{red}}(\dd{\pi}(X_H),\dd{\pi}(v))=\omega(X_H,v)=\dd{H}(v)=\dd{H_{\mathrm{red}}}(\dd{\pi}(v))$이므로 $\dd{\pi}(X_H)$는 $H_{\mathrm{red}}$의 Hamiltonian 벡터장이다. 이것이 고전역학에서 보존량을 이용해 phase space의 차원을 낮추는 절차의 좌표 없는 정식화이다.
:::

---

**참고문헌**

**[CdS]** A. Cannas da Silva, *Lectures on Symplectic Geometry*, Lecture Notes in Mathematics 1764, Springer, 2008.  
**[MS]** D. McDuff and D. Salamon, *Introduction to Symplectic Topology*, 3rd ed., Oxford University Press, 2017.  
**[MW]** J. Marsden and A. Weinstein, *Reduction of symplectic manifolds with symmetry*, Rep. Mathematical Phys. **5** (1974), 121–130.  
**[Mey]** K. R. Meyer, *Symmetries and integrals in mechanics*, in *Dynamical Systems* (M. M. Peixoto, ed.), Academic Press, 1973, pp. 259–272.
