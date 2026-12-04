import { useEffect, useState } from "react"

const sections = [
  ["inicio", "Início"],
  ["introducao", "Introdução"],
  ["racismo", "Racismo"],
  ["homofobia", "Homofobia"],
  ["transfobia", "Transfobia"],
  ["misoginia", "Misoginia"],
  ["reflexao", "Reflexão"],
]

const themes = [
  {
    id: "racismo",
    n: "01",
    title: "Racismo",
    line: "Quando a representatividade se transforma em alvo.",
    tag: "Recepção do público",
  },
  {
    id: "homofobia",
    n: "02",
    title: "Homofobia",
    line: "Quando o amor se torna motivo de julgamento.",
    tag: "Narrativa do jogo",
  },
  {
    id: "transfobia",
    n: "03",
    title: "Transfobia",
    line: "Quando o preconceito tenta apagar quem alguém é.",
    tag: "Narrativa do jogo",
  },
  {
    id: "misoginia",
    n: "04",
    title: "Misoginia",
    line: "O corpo feminino não existe para satisfazer expectativas.",
    tag: "Recepção do público",
  },
]

const impact = {
  racismo: [
    "A pergunta não deveria ser por que uma atriz negra interpretou Sarah. Deveria ser por que sua presença incomodou tanto.",
    "Representatividade não deveria ser motivo de ataque.",
    "A ficção também revela os preconceitos da realidade.",
  ],
  homofobia: [
    "O amor não deveria precisar de autorização para existir.",
    "O problema nunca foi o beijo. Foi o preconceito de quem assistiu.",
    "Ninguém deveria ser obrigado a esconder quem ama para se sentir seguro.",
  ],
  transfobia: [
    "Ser quem você é não deveria colocar sua vida em risco.",
    "O preconceito tenta transformar diferenças em ameaças.",
    "Respeitar a identidade de alguém é reconhecer sua humanidade.",
  ],
  misoginia: [
    "Uma mulher não precisa ser desejável para ser protagonista.",
    "O corpo feminino não existe para satisfazer expectativas.",
    "Quando uma mulher deixa de agradar ao olhar masculino, sua existência passa a ser questionada.",
  ],
}

function Arrow() {
  return (
    <span className="firefly-arrow" aria-hidden="true">
      <img src="/images/firefly-emblem.png" alt="" />
    </span>
  )
}

function Fireflies({ subtle = false }: { subtle?: boolean }) {
  return (
    <div className={`fireflies ${subtle ? "subtle" : ""}`} aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <i key={index} />
      ))}
    </div>
  )
}

function MushroomCluster({ side }: { side: "left" | "right" }) {
  return (
    <div className={`mushroom-cluster ${side}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  )
}

function SectionLabel({
  number,
  children,
}: {
  number: string
  children: React.ReactNode
}) {
  return (
    <div className="section-label reveal">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  )
}

function VisualArchive({
  names,
  note,
  variant = "forest",
}: {
  names: string
  note: string
  variant?: "forest" | "ruin" | "cover" | "nico" | "dina" | "lev" | "abby"
}) {
  const imageMeta =
    variant === "nico"
      ? {
          description:
            "Comparação visual entre Nico Parker como Sarah e a personagem Sarah no jogo",
          caption: "Nico Parker na adaptação da HBO × Sarah no jogo original",
        }
      : variant === "dina"
        ? {
            description: "Ellie e Dina juntas durante o baile em Jackson",
            caption: "Ellie e Dina · cena do baile em Jackson",
          }
        : variant === "lev"
          ? {
              description:
                "Retrato de Lev em The Last of Us Part II, com arco e flechas",
              caption: "Lev · The Last of Us Part II",
            }
          : variant === "abby"
            ? {
                description:
                  "Abby em The Last of Us Part II, de braços cruzados e com equipamento nas costas",
                caption: "Abby · The Last of Us Part II",
              }
            : null

  return (
    <figure className={`visual-archive reveal ${variant}`}>
      <div
        className="archive-image"
        role="img"
        aria-label={
          imageMeta
            ? imageMeta.description
            : `Espaço reservado para imagem oficial de ${names}`
        }
      />
      <figcaption>
        <strong>{names}</strong>
        <span>{note}</span>
        <small>
          {imageMeta
            ? imageMeta.caption
            : "Material oficial a inserir · enquadramento editorial 16:10"}
        </small>
      </figcaption>
    </figure>
  )
}

function ImpactQuotes({ items }: { items: string[] }) {
  return (
    <div className="impact-list">
      {items.map((item, index) => (
        <blockquote className="reveal" key={item}>
          <span>0{index + 1}</span>
          <p>“{item}”</p>
        </blockquote>
      ))}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("inicio")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("visible"),
        )
      },
      { threshold: 0.12 },
    )
    document
      .querySelectorAll(".reveal")
      .forEach((el) => revealObserver.observe(el))

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(
          (entry) => entry.isIntersecting && setActive(entry.target.id),
        )
      },
      { rootMargin: "-35% 0px -55% 0px" },
    )
    sections.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) sectionObserver.observe(el)
    })
    return () => {
      window.removeEventListener("scroll", onScroll)
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <div
        className="progress"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
      <header className="topbar">
        <button
          className="wordmark"
          onClick={() => goTo("inicio")}
          aria-label="Voltar ao início"
        >
          TLOU <span>/ sociedade</span>
        </button>
        <div className="section-status" aria-label="Símbolo dos Vagalumes">
          <img src="/images/firefly-emblem.png" alt="" />
        </div>
        <button
          className={`menu-trigger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
        >
          <span>{menuOpen ? "FECHAR" : "MENU"}</span>
          <i />
          <i />
        </button>
      </header>

      <nav
        id="main-menu"
        className={`menu-overlay ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="menu-meta">
          ÍNDICE DO PROJETO <span>2025—</span>
        </div>
        <div className="menu-links">
          {sections.map(([id, label], index) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              className={active === id ? "active" : ""}
            >
              <span>0{index + 1}</span>
              {label}
              <Arrow />
            </button>
          ))}
        </div>
      </nav>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-visual">
            <div className="hero-image" />
            <div className="hero-shade" />
            <div className="hero-grain" />
            <Fireflies />
            <div className="field-note hero-in delay-1">
              <span>REGISTRO 01 / ELLIE WILLIAMS</span>
              <span>FLORESTA · PATROLHA</span>
            </div>
          </div>
          <div className="hero-content">
            <div className="hero-title hero-in delay-2">
              <p className="eyebrow">
                Preconceito · representatividade · sociedade
              </p>
              <h1>THE LAST OF US</h1>
            </div>
            <div className="hero-bottom hero-in delay-3">
              <div className="hero-manifesto">
                <p>O apocalipse não criou nossos monstros.</p>
                <strong>Antes dos infectados, já existia o ódio.</strong>
              </div>
              <button onClick={() => goTo("introducao")}>
                EXPLORAR O PROJETO <Arrow />
              </button>
            </div>
          </div>
          <div
            className="game-index"
            aria-label="Referências do universo do jogo"
          >
            <div>
              <span>26.09.2013</span>
              <strong>DIA DO SURTO</strong>
            </div>
            <div>
              <span>JACKSON / WY</span>
              <strong>COMUNIDADE</strong>
            </div>
            <div>
              <span>CORDYCEPS</span>
              <strong>INFECÇÃO</strong>
            </div>
            <div>
              <span>VAGALUMES</span>
              <strong>PROCURE A LUZ</strong>
            </div>
          </div>
        </section>

        <section id="introducao" className="intro section-pad">
          <Fireflies subtle />
          <MushroomCluster side="right" />
          <SectionLabel number="01">PRÓLOGO / O QUE PERMANECE</SectionLabel>
          <div className="intro-grid">
            <h2 className="display reveal">
              O MUNDO ACABOU.
              <br />
              <em>A INTOLERÂNCIA</em>
              <br />
              PERMANECEU.
            </h2>
            <div className="body-copy reveal">
              <p>
                Em <i>The Last of Us</i>, a humanidade enfrenta um mundo
                devastado por uma infecção que transformou completamente a
                sociedade. Em meio ao caos, sobreviver se torna uma necessidade
                diária.
              </p>
              <p>
                Mas existe algo que a destruição não conseguiu eliminar: o
                preconceito.
              </p>
              <p>
                Mesmo quando as estruturas sociais desmoronam, a discriminação
                continua presente nas relações humanas. A violência não se
                manifesta apenas por meio dos infectados, mas também nas
                atitudes, nos julgamentos e na exclusão daqueles que são
                considerados diferentes.
              </p>
              <p>
                A obra nos permite refletir sobre uma realidade que ultrapassa a
                ficção: o verdadeiro perigo nem sempre está do lado de fora.
              </p>
            </div>
          </div>
          <blockquote className="statement reveal">
            “Nem toda violência
            <br />
            deixa marcas visíveis.”
          </blockquote>
          <div className="concept reveal">
            <span>CONCEITO CENTRAL</span>
            <p>
              <i>The Last of Us</i> apresenta uma humanidade tentando sobreviver
              em um mundo devastado por uma infecção. Entretanto, mesmo diante
              da destruição, continuam existindo violência, exclusão,
              preconceito e intolerância.
            </p>
            <p>
              O projeto explora o contraste entre a luta dos personagens pela
              sobrevivência e os problemas sociais que continuam presentes nas
              relações humanas.
            </p>
            <p>
              A ideia é mostrar que a humanidade não precisa enfrentar um
              apocalipse para reproduzir comportamentos desumanos.
            </p>
          </div>
          <div className="themes-grid">
            {themes.map((theme) => (
              <button
                className="theme-card reveal"
                key={theme.id}
                onClick={() => goTo(theme.id)}
              >
                <span className="theme-num">{theme.n}</span>
                <span className="theme-tag">{theme.tag}</span>
                <strong>{theme.title}</strong>
                <p>{theme.line}</p>
                <Arrow />
              </button>
            ))}
          </div>
          <blockquote className="central-message reveal">
            “O mundo pode sobreviver ao fim da civilização. Mas de que adianta
            sobreviver se ainda não aprendemos a respeitar uns aos outros?”
          </blockquote>
        </section>

        <section id="racismo" className="topic section-pad moss">
          <Fireflies subtle />
          <SectionLabel number="02">
            REPRESENTATIVIDADE / RECEPÇÃO DO PÚBLICO
          </SectionLabel>
          <div className="topic-head">
            <h2 className="display reveal">
              RACISMO —<br />
              <em>A COR DA PELE</em>
              <br />
              AINDA INCOMODA.
            </h2>
            <p className="topic-sub reveal">
              Quando a representatividade se transforma em alvo.
            </p>
          </div>
          <div className="context-grid">
            <VisualArchive
              names="NICO PARKER / SARAH"
              note="Adaptação HBO × jogo original"
              variant="nico"
            />
            <div className="body-copy reveal">
              <div className="source-badge">
                CONTEXTO · ADAPTAÇÃO TELEVISIVA E RECEPÇÃO REAL
              </div>
              <p>
                A escalação de Nico Parker para interpretar Sarah na série The Last of Us provocou uma onda de ataques racistas nas redes sociais. No jogo, Sarah é retratada como uma personagem branca.
              </p>
              <p>
                Na adaptação televisiva, a personagem ganhou vida através de uma atriz negra — e, para parte do público, isso foi motivo suficiente para transformar uma escolha de elenco em uma justificativa para o preconceito.
              </p>
              <p>
                A personagem Sarah era branca no jogo original e foi
                interpretada por uma atriz negra na adaptação. Após a escalação,
                Nico Parker recebeu comentários racistas e ataques direcionados
                à sua aparência.
              </p>
              <p>
                Nico Parker foi alvo de comentários racistas, questionamentos sobre sua aparência e manifestações de rejeição que ultrapassaram qualquer crítica artística. O problema deixou de ser a fidelidade de uma adaptação e passou a ser a dificuldade de algumas pessoas em aceitar uma mulher negra ocupando um espaço que, historicamente, foi associado à branquitude.
              </p>
            </div>
          </div>
          <div className="text-split">
            <span className="chapter">
              A REPRESENTAÇÃO COMO ESPAÇO DE DISPUTA
            </span>
            <div className="body-copy reveal">
              <p>
                A representatividade deveria ampliar possibilidades, mas ainda
                existem pessoas que enxergam a presença de determinados grupos
                como uma ameaça.
              </p>
              <p>
                A escalação de Nico Parker para interpretar Sarah demonstrou
                como personagens e universos fictícios também se tornam espaços
                de disputa social. Em vez de avaliar a atuação, parte do público
                direcionou ataques à atriz por sua aparência e sua identidade
                racial.
              </p>
              <p>
                O problema não está na representação de uma atriz negra em uma
                história. Está no preconceito de quem acredita que determinados
                espaços, personagens e narrativas possuem uma cor definida.
              </p>
            </div>
          </div>
          <ImpactQuotes items={impact.racismo} />
        </section>

        <section id="homofobia" className="topic section-pad ash">
          <Fireflies subtle />
          <SectionLabel number="03">AFETO / NARRATIVA DO JOGO</SectionLabel>
          <div className="topic-head">
            <h2 className="display reveal">
              HOMOFOBIA —<br />
              <em>EXISTIR</em> NÃO DEVERIA
              <br />
              SER UMA BATALHA.
            </h2>
            <p className="topic-sub reveal">
              Quando o amor se torna motivo de julgamento.
            </p>
          </div>
          <div className="context-grid reverse">
            <VisualArchive
              names="ELLIE + DINA"
              note="O baile em Jackson · afeto e humanidade"
              variant="dina"
            />
            <div className="body-copy reveal">
              <div className="source-badge">
                CONTEXTO · THE LAST OF US PART II
              </div>
              <p>Ellie e Dina.</p>
              <p>
                 a cena do baile em Jackson, em{" "}
                <i>The Last of Us Part II</i>, na qual Ellie e Dina se beijam e
                são alvo de um comentário homofóbico feito por Seth.
              </p>
              <p>
                Em The Last of Us Part II, Ellie e Dina são um casal que vive seu relacionamento em Jackson. Durante uma festa na comunidade, as duas dançam juntas e compartilham um beijo, demonstrando naturalmente o carinho que sentem uma pela outra.
              </p>
              <p>
                O momento, entretanto, é interrompido por Seth, um dos moradores, que reage à demonstração de afeto com comentários homofóbicos e expressões ofensivas direcionadas às duas. A situação provoca constrangimento e evidencia como até mesmo um gesto simples de amor pode se tornar alvo de intolerância.
              </p>
              <p>
                A situação provoca constrangimento e evidencia como até mesmo um gesto simples de amor pode se tornar alvo de intolerância.
A cena vai além da ficção: ela representa uma realidade enfrentada diariamente por milhares de pessoas LGBTQIA+. Pessoas que precisam lidar com insultos, julgamentos e hostilidade simplesmente por expressarem seus sentimentos ou viverem seus relacionamentos abertamente.
              </p>
            </div>
          </div>
          <ImpactQuotes items={impact.homofobia} />
        </section>

        <section id="transfobia" className="topic section-pad earth">
          <Fireflies subtle />
          <MushroomCluster side="left" />
          <SectionLabel number="04">
            IDENTIDADE / NARRATIVA DO JOGO
          </SectionLabel>
          <div className="topic-head">
            <h2 className="display reveal">
              TRANSFOBIA —<br />A IDENTIDADE DE ALGUÉM
              <br />
              <em>NÃO É UMA AMEAÇA.</em>
            </h2>
            <p className="topic-sub reveal">
              Quando o preconceito tenta apagar quem alguém é.
            </p>
          </div>
          <div className="context-grid">
            <VisualArchive
              names="LEV"
              note="Identidade, pertencimento e resistência"
              variant="lev"
            />
            <div className="body-copy reveal">
              <div className="source-badge">
                CONTEXTO · THE LAST OF US PART II
              </div>
              
              <p>
                Lev é um garoto trans que pertenceu ao grupo dos Serafitas. Ele
                sofre rejeição por não corresponder às expectativas de gênero
                impostas pelo grupo.
              </p>
              <p>
                A história apresenta situações de violência, exclusão e
                desrespeito à sua identidade.
              </p>
              <p>
                Lev representa uma das discussões mais importantes sobre
                identidade e pertencimento presentes em{" "}
                <i>The Last of Us Part II</i>.
              </p>
              <p>
                Por não se encaixar nas regras e expectativas impostas pelos
                Serafitas, ele passa a ser rejeitado e perseguido. Sua
                identidade se torna motivo de violência em um ambiente no qual a
                diferença é tratada como ameaça.
              </p>
              <p>
                Sua trajetória permite discutir a transfobia e a violência
                enfrentada por pessoas trans quando sua existência não é
                reconhecida ou respeitada.
              </p>
              <p>
                A identidade de uma pessoa não deveria ser motivo de humilhação,
                perseguição ou exclusão.
              </p>
            </div>
          </div>
          <ImpactQuotes items={impact.transfobia} />
        </section>

        <section id="misoginia" className="topic section-pad black">
          <Fireflies subtle />
          <SectionLabel number="05">CORPO / RECEPÇÃO DO PÚBLICO</SectionLabel>
          <div className="topic-head">
            <h2 className="display reveal">
              MISOGINIA —<br />
              QUANDO UMA MULHER
              <br />
              <em>NÃO CORRESPONDE</em>
              <br />
              AO QUE ESPERAM DELA.
            </h2>
            <p className="topic-sub reveal">
              O corpo feminino não existe para satisfazer expectativas.
            </p>
          </div>
          <div className="context-grid reverse">
            <VisualArchive
              names="ABBY"
              note="Força, autonomia e protagonismo"
              variant="abby"
            />
            <div className="body-copy reveal">
              <div className="source-badge">
                CONTEXTO · PERSONAGEM E RECEPÇÃO REAL
              </div>
              
              <p>
                Abby se tornou alvo de comentários misóginos e ataques
                relacionados à sua aparência física e musculatura por parte de
                algumas pessoas do público.
              </p>
              <p>
                É importante diferenciar críticas legítimas à narrativa do jogo
                de ataques direcionados ao corpo da personagem e à ideia de como
                uma mulher deveria ser.
              </p>
              <p>
                Abby rompe com um padrão frequentemente reproduzido nos jogos: o
                de personagens femininas construídas para atender às
                expectativas estéticas do público.
              </p>
              <p>
                Sua força física, musculatura e personalidade desafiam
                representações tradicionais da feminilidade.
              </p>
              <p>
                Entretanto, parte da reação à personagem ultrapassou a crítica
                narrativa e passou a atacar seu corpo e sua aparência.
              </p>
              <p>
                Esse comportamento revela uma questão presente na sociedade:
                mulheres continuam sendo julgadas por não corresponderem aos
                padrões que lhes são impostos.
              </p>
              <p>
                Uma mulher não precisa ser delicada, frágil, magra ou desejável
                para ocupar espaços de protagonismo.
              </p>
            </div>
          </div>
          <ImpactQuotes items={impact.misoginia} />
        </section>

        <section id="reflexao" className="finale">
          <div className="finale-bg" aria-hidden="true">
            <img src="/images/joel-ellie-finale.jpeg" alt="" />
          </div>
          <Fireflies subtle />
          <div className="finale-content section-pad">
            <SectionLabel number="06">EPÍLOGO / O QUE ESCOLHEMOS</SectionLabel>
            <h2 className="display reveal">
              O VERDADEIRO APOCALIPSE É
              <br />
              <em>ESQUECER NOSSA HUMANIDADE.</em>
            </h2>
            <div className="body-copy finale-copy reveal">
              <p>
                <i>The Last of Us</i> apresenta um mundo em que a humanidade
                luta para continuar existindo. Entretanto, sua narrativa também
                nos permite observar algo muito mais próximo da nossa realidade:
                a dificuldade que ainda temos de respeitar as diferenças.
              </p>
              <p>
                Racismo, homofobia, transfobia e misoginia não são consequências
                de um apocalipse fictício. São problemas reais, construídos e
                reproduzidos dentro da própria sociedade.
              </p>
              <p>
                Os infectados representam uma ameaça à sobrevivência. Mas o
                preconceito representa uma ameaça à dignidade humana.
              </p>
              <p>
                Talvez a maior reflexão deixada pela obra seja esta: não basta
                sobreviver ao fim do mundo se continuarmos reproduzindo aquilo
                que nos desumaniza.
              </p>
            </div>
            <blockquote className="final-quote reveal">
              “O mundo não precisa acabar
              <br />
              para que a humanidade se perca.”
            </blockquote>
            <div className="firefly-signoff reveal">
              <span className="firefly-mark" aria-hidden="true">
                <img src="/images/firefly-emblem.png" alt="" />
              </span>
              <p>
                QUANDO ESTIVER PERDIDO NA ESCURIDÃO
                <strong>PROCURE A LUZ.</strong>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>
          OS MONSTROS PODEM ESTAR ENTRE NÓS.
          <br />
          <strong>MAS O PRECONCEITO É UMA ESCOLHA.</strong>
        </p>
        <button onClick={() => goTo("inicio")}>
          VOLTAR AO INÍCIO <Arrow />
        </button>
        <span>THE LAST OF US · SOCIEDADE / Emily Batista</span>
      </footer>
    </div>
  )
}
