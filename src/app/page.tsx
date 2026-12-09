import Image from "next/image";
import Link from "next/link";
import { Contacto } from "@/componentes/Bloques";
import { Resenas } from "@/componentes/Resenas";
import { resenasHome } from "@/contenido/resenas";
import {
  linkWhatsApp,
  textoRespuesta,
  mostrarPendientes,
  problemas,
  problemasConPagina,
  sitio,
  tratamientos,
  urlProblema,
  urlTratamiento,
} from "@/contenido";

const destacados = ["toxina-botulinica", "bioestimulacion", "rinomodelacion"];

const pasos = [
  {
    titulo: "Evaluación",
    texto:
      "La doctora revisa tu piel, repasa antecedentes y escucha qué te gustaría mejorar.",
  },
  {
    titulo: "Plan",
    texto:
      "Se define qué tratamiento corresponde, en qué orden y con qué cuidados en casa.",
  },
  {
    titulo: "Seguimiento",
    texto:
      "Controles pautados para revisar la evolución y ajustar si el caso lo requiere.",
  },
];

export default function Home() {
  const rostro = problemas.filter((p) => p.grupo === "Rostro");
  const cuerpo = problemas.filter((p) => p.grupo === "Cuerpo");
  const visibles = tratamientos.filter(
    (t) => mostrarPendientes || !t.aConfirmar,
  );
  const conocidos = visibles.filter((t) => t.enMenu);
  const estrella = destacados
    .map((slug) => tratamientos.find((t) => t.slug === slug))
    .filter((t) => t !== undefined);

  return (
    <>
      {/* Portada */}
      <header className="h-hero">
        <div className="wrap ancho h-hero-grid">
          <div className="h-hero-texto">
            <p className="eyebrow">
              Centro Piel y Estética · Las Cañitas y Pilar
            </p>
            <h1>
              Dermatología
              <span className="linea2">y estética</span>
              <span className="script">con criterio médico</span>
            </h1>
            <p className="bajada">
              Un equipo de dermatólogos y cosmiatras dirigido por la Dra. Laura
              Mijelshon. Cada tratamiento empieza con una evaluación médica, y
              recién ahí se define el plan.
            </p>
            <div className="acciones">
              <Link className="btn primario" href="#consulta">
                Reservar evaluación
              </Link>
              <Link className="btn secundario" href="/tratamientos">
                Ver tratamientos
              </Link>
            </div>
          </div>
          <div className="h-hero-foto">
            <Image
              src="/consultorio-recepcion-2.jpg"
              alt="Sala de espera y recepción del Centro Piel y Estética"
              width={1400}
              height={1400}
              sizes="(max-width: 900px) 92vw, 560px"
              priority
            />
            <a
              className="h-credencial"
              href="#quien-te-atiende"
              aria-label="Ver quién te atiende: Dra. Laura Mijelshon"
            >
              <span className="h-cred-simbolo" aria-hidden="true" />
              <div>
                <b>Dra. Laura Mijelshon</b>
                <span>
                  Directora médica · Médica dermatóloga · UBA · M.N. 72517
                </span>
                <span>
                  Miembro titular de la Sociedad Argentina de Dermatología
                </span>
              </div>
            </a>
          </div>
        </div>
        <div className="wrap ancho h-datos">
          <div>
            <b>+20</b>
            <span>años de trayectoria</span>
          </div>
          <div>
            <b>2</b>
            <span>consultorios, en Las Cañitas y en Pilar</span>
          </div>
          <div>
            <b>0</b>
            <span>cirugías: todo se resuelve en consultorio</span>
          </div>
          <div>
            <b>{problemasConPagina.length}</b>
            <span>motivos de consulta con su propia guía</span>
          </div>
        </div>
      </header>

      {/* Cinta de tratamientos */}
      <div className="h-cinta" aria-hidden="true">
        <div className="h-cinta-pista">
          {[0, 1].map((n) => (
            <span key={n}>
              {visibles.map((t) => (
                <i key={t.slug}>{t.corto ?? t.nombre}</i>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Doble entrada */}
      <section className="h-entradas">
        <div className="wrap ancho">
          <div className="h-titulo">
            <h2>
              Dos caminos
              <span className="script oscuro">
                para llegar a tu tratamiento
              </span>
            </h2>
            <p>
              Podés empezar por lo que te preocupa o por el tratamiento que ya
              conocés. Los dos llevan a la misma información.
            </p>
          </div>
          <div className="h-paneles">
            <div className="h-panel claro">
              <p className="h-numero">01</p>
              <h3>Por lo que te preocupa</h3>
              <div className="h-listas">
                <div>
                  <p className="eyebrow oscuro">Rostro</p>
                  <ul>
                    {rostro.map((p) => (
                      <li key={p.slug}>
                        <Link href={urlProblema(p)}>{p.nombre}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow oscuro">Cuerpo</p>
                  <ul>
                    {cuerpo.map((p) => (
                      <li key={p.slug}>
                        <Link href={urlProblema(p)}>{p.nombre}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="h-panel marino">
              <p className="h-numero">02</p>
              <h3>Por el tratamiento que ya conocés</h3>
              <ul>
                {conocidos.map((t) => (
                  <li key={t.slug}>
                    <Link href={urlTratamiento(t)}>{t.nombre}</Link>
                  </li>
                ))}
              </ul>
              <Link className="h-todos" href="/tratamientos">
                Ver los {visibles.length} tratamientos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Destacados */}
      <section className="h-destacados">
        <div className="wrap ancho">
          <p className="eyebrow oscuro">Tratamientos destacados</p>
          <div className="h-dest-grid">
            {estrella.map((t, i) => (
              <Link className="h-dest" key={t.slug} href={urlTratamiento(t)}>
                <span className="h-dest-n">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{t.nombre}</h3>
                <p>{t.resumen}</p>
                <span className="h-dest-ir">Ver tratamiento</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="h-metodo">
        <div className="wrap ancho">
          <div className="h-titulo">
            <h2>
              Cómo trabajamos<span className="script">paso a paso</span>
            </h2>
          </div>
          <div className="h-pasos">
            {pasos.map((p, i) => (
              <div key={p.titulo}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </div>
            ))}
          </div>
          <div className="h-limite">
            <h3>Lo que no hacemos</h3>
            <p>
              En el centro no realizamos procedimientos quirúrgicos. Cuando la
              evaluación indica que un caso necesita cirugía, lo decimos en la
              consulta y derivamos.
            </p>
          </div>
        </div>
      </section>

      {/* La doctora */}
      <section className="h-doctora" id="quien-te-atiende">
        <div className="wrap ancho h-doctora-grid">
          <div className="h-doctora-foto">
            <Image
              src="/dra-mijelshon-home.jpg"
              alt="Dra. Laura Mijelshon en el consultorio"
              width={1400}
              height={1750}
              sizes="(max-width: 900px) 80vw, 440px"
            />
          </div>
          <div>
            <p className="script oscuro suelto">Quién te atiende</p>
            <h2>Dra. Laura Mijelshon</h2>
            <p>
              Dirige el Centro Piel y Estética desde hace más de 20 años, con
              responsabilidad y respeto por sus pacientes.
            </p>
            <ul className="corrige una">
              <li>
                Médica dermatóloga recibida en la Universidad de Buenos Aires
              </li>
              <li>Miembro titular de la Sociedad Argentina de Dermatología</li>
              <li>
                Docente de pre y posgrado en Dermatología (UBA y Universidad del
                Salvador)
              </li>
            </ul>
            <p className="h-link">
              <Link href="/nosotros">Conocé al equipo</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Mujeres adultas */}
      <section className="h-mujeres">
        <div className="wrap ancho h-mujeres-grid">
          <div className="h-mujeres-texto">
            <p className="script oscuro suelto">Tu piel, en cada etapa</p>
            <h2>Cuidarte a los 40, a los 50 y después</h2>
            <p>
              Muchas de nuestras pacientes se atienden con nosotras hace años.
              Evaluamos cada caso en consulta y te proponemos solo lo que tu
              piel necesita, buscando que te veas como vos.
            </p>
            <p className="h-link">
              <Link href="/tratamientos">Ver tratamientos</Link>
            </p>
          </div>
          <div className="h-mujeres-fotos">
            <figure>
              <Image
                src="/fotos/mujer-beige.jpg"
                alt="Mujer de unos cincuenta años sonriendo, sentada"
                width={900}
                height={1350}
                sizes="(max-width: 900px) 30vw, 230px"
              />
            </figure>
            <figure>
              <Image
                src="/fotos/mujer-risa.jpg"
                alt="Mujer de unos cuarenta y cinco años riéndose"
                width={900}
                height={1327}
                sizes="(max-width: 900px) 30vw, 230px"
              />
            </figure>
            <figure>
              <Image
                src="/fotos/mujer-canas.jpg"
                alt="Mujer de pelo canoso sonriendo al aire libre"
                width={900}
                height={1350}
                sizes="(max-width: 900px) 30vw, 230px"
              />
            </figure>
          </div>
        </div>
      </section>

      <Resenas items={resenasHome} />

      {/* Dermatología y depilación */}
      <section className="h-areas">
        <div className="wrap ancho h-areas-grid">
          <Link href="/dermatologia" className="h-area">
            <p className="eyebrow oscuro">Dermatología clínica</p>
            <h3>Consulta dermatológica</h3>
            <p>
              Presencial en Las Cañitas y Pilar, o virtual. Atención por OSDE y
              Swiss Medical.
            </p>
            <span className="h-dest-ir">Ver la sección</span>
          </Link>
          <Link href="/depilacion" className="h-area">
            <p className="eyebrow oscuro">Depilación</p>
            <h3>Depilación láser</h3>
            <p>
              En todas las zonas del cuerpo, con láser Soprano Ice y luz pulsada
              Harmony.
            </p>
            <span className="h-dest-ir">Ver la sección</span>
          </Link>
        </div>
      </section>

      {/* Consultorios */}
      <section className="h-sedes">
        <div className="wrap ancho h-sedes-layout">
          <figure className="h-sedes-foto">
            <Image
              src="/recepcion-piel-y-estetica.jpg"
              alt="Recepción del Centro Piel y Estética en Las Cañitas"
              width={1400}
              height={1750}
              sizes="(max-width: 900px) 92vw, 460px"
            />
          </figure>
          <div>
            <div className="h-titulo">
              <h2>
                Dónde estamos
                <span className="script oscuro">Las Cañitas y Pilar</span>
              </h2>
            </div>
            <div className="h-sedes-grid">
              {sitio.sedes.map((s) => (
                <div key={s.nombre}>
                  <h3>{s.nombre}</h3>
                  <p>{s.direccion.replace(/\s*\[\[.*?\]\]/g, "")}</p>
                  <a href={s.mapa} target="_blank" rel="noopener noreferrer">
                    Ver en el mapa
                  </a>
                </div>
              ))}
              <div>
                <h3>Escribinos</h3>
                <p>{textoRespuesta}</p>
                <a
                  href={linkWhatsApp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-evento="clic_whatsapp"
                >
                  WhatsApp
                </a>
                <a
                  href={sitio.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram @pielyestetica
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contacto origen="Home" />
    </>
  );
}
