import type { Route } from "./+types/directrices";
import "./directrices.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Directrices | StarlyMC" },
    {
      name: "description",
      content:
        "Toda la información relacionada con las normas y políticas de la comunidad. (Editado por última vez: 23-11-2026)",
    },
    { name: "theme-color", content: "#ffffff" },
  ];
}

const sections = [
  { id: "minecraft", label: "Normas de Minecraft" },
  { id: "discord", label: "Normas de Discord" },
  { id: "compras", label: "Política de compras" },
  { id: "legal", label: "Información legal" },
  { id: "privacidad", label: "Política de privacidad" },
  { id: "tos", label: "Términos y condiciones" },
];

export default function Directrices() {
  return (
    <div className="directrices-page">
      <aside className="directrices-sidebar">
        <a className="directrices-brand" href="/" aria-label="StarlyMC - Inicio">
          <img src="/starlymc-logo.webp" alt="Logo de StarlyMC" />
          <span className="directrices-brand-name">
            Starly<span>MC</span>
          </span>
          <span className="directrices-brand-subtitle">DIRECTRICES</span>
        </a>

        <div className="directrices-sidebar-divider" />

        <span className="directrices-nav-heading">DOCUMENTACIÓN</span>

        <nav className="directrices-nav">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>

        <div className="directrices-sidebar-footer">
          <a href="/">← Volver a StarlyMC</a>
        </div>
      </aside>

      <main className="directrices-content">
        <div className="directrices-content-inner">
          <header className="directrices-page-header">
            <span>STARLYMC / DIRECTRICES</span>
            <h1>Directrices oficiales</h1>
            <p>
              Toda la información relacionada con las normas y políticas de
              la comunidad.
            </p>
          </header>

          {/* 01. NORMAS DE MINECRAFT */}
          <section id="minecraft" className="directrices-section">
            <span className="directrices-section-number">01</span>
            <h2>Normativas del servidor de Minecraft</h2>
            <p>
              Estas normas establecen las condiciones de convivencia y
              comportamiento dentro de los servidores de Minecraft de StarlyMC.
              Son aplicables a todos los jugadores, independientemente de su
              rango, antigüedad o relación con el equipo. El desconocimiento de
              estas normas no exime de su cumplimiento.
            </p>
            <p>
              Los tiempos de sanción que pueda comunicar el equipo son
              orientativos y podrán variar según la gravedad de la infracción,
              la intencionalidad, el perjuicio causado, la reiteración y el
              historial del jugador. Las normas podrán actualizarse cuando
              resulte necesario; la versión publicada en esta página será la
              referencia vigente.
            </p>

            <h3>1. Respeto y convivencia</h3>
              <p>
                Trata con respeto al resto de jugadores y al equipo de StarlyMC.
                No se permiten insultos graves, amenazas, acoso, hostigamiento,
                discriminación ni ataques personales.
                No se permite provocar conflictos de forma reiterada,
                perseguir a otros jugadores para incomodarlos o incitar a la
                comunidad a acosar a una persona.
                Las bromas deben mantenerse dentro de límites razonables. Que
                un mensaje se presente como una broma no justifica el acoso ni
                el comportamiento dañino.
              </p>

            <h3>2. Uso del chat</h3>
              <p>
                No se permite el spam, flood, abuso de mayúsculas, mensajes
                repetitivos ni el uso del chat para molestar deliberadamente.
                No publiques contenido sexual explícito, violento extremo,
                ilegal o que pueda resultar especialmente perjudicial para
                otros usuarios.
                No utilices el chat para compartir información personal propia
                o de terceros que no deba hacerse pública.
                Utiliza cada canal o sistema de comunicación para la finalidad
                prevista y sigue las indicaciones específicas que aparezcan en
                el servidor.
              </p>

            <h3>3. Modificaciones y ventajas injustas</h3>
              <p>
                Está prohibido utilizar clientes modificados, programas,
                macros, automatizaciones o modificaciones que proporcionen
                ventajas injustas o alteren el funcionamiento previsto del
                juego.
                No se permite utilizar hacks, clientes de trampas, x-ray,
                kill-aura, aim-assist, autoclickers no autorizados, fly,
                speed, reach... Tampoco otros tipos de programas que ofrezcan 
                ventajas o herramientas equivalentes.
                Las modificaciones visuales o de rendimiento solo podrán
                utilizarse cuando no otorguen ventajas competitivas prohibidas
                y sean compatibles con las reglas específicas del servidor.
                Si tienes dudas sobre una modificación, consulta al equipo
                antes de utilizarla. La falta de conocimiento sobre su
                funcionamiento no garantiza que su uso esté permitido.
              </p>

            <h3>4. Bugs, exploits y vulnerabilidades</h3>
              <p>
                No está permitido aprovechar errores, duplicaciones, fallos de
                plugins o vulnerabilidades para obtener objetos, dinero,
                permisos o cualquier otro beneficio.
                Los errores detectados deben comunicarse al equipo mediante
                los canales de soporte disponibles, evitando divulgarlos o
                facilitar que otros jugadores los exploten.
                No se permite ocultar, vender, intercambiar ni distribuir
                métodos que permitan abusar de fallos del servidor.
              </p>

            <h3>5. Robos, destrucción y propiedades</h3>
              <p>
                Respeta las protecciones, parcelas, construcciones y
                pertenencias de los demás jugadores.
                No está permitido robar, destruir, modificar o sabotear
                propiedades ajenas cuando las normas o los sistemas del modo
                de juego protejan expresamente esos bienes.
                No utilices cuentas alternativas, mecanismos indirectos ni
                errores del servidor para acceder a zonas protegidas o eludir
                las restricciones de propiedad.
                Las disputas sobre límites, reclamaciones o propiedad deberán
                comunicarse al equipo con la información y las pruebas
                disponibles.
              </p>

            <h3>6. PvP y comportamiento competitivo</h3>
              <p>
                Respeta las reglas de combate propias de cada modalidad y no
                utilices errores, modificaciones prohibidas o métodos externos
                para obtener ventaja.
                No se permite organizar engaños o situaciones abusivas que
                vulneren las reglas específicas de una modalidad.
                Las provocaciones, amenazas o persecuciones que excedan la
                competición normal podrán ser sancionadas.
              </p>

            <h3>7. Economía e intercambios</h3>
              <p>
                No se permite aprovechar bugs, duplicaciones o métodos
                fraudulentos para generar, transferir u ocultar dinero u
                objetos.
                No suplantes a otros jugadores ni falsifiques pruebas,
                transacciones o acuerdos comerciales.
                Antes de realizar un intercambio, comprueba sus condiciones y
                el destinatario. Comunica al equipo cualquier operación
                sospechosa o posible estafa.
                El equipo podrá revisar y, cuando corresponda, retirar
                beneficios u objetos cuya obtención se haya demostrado que
                vulnera estas normas.
              </p>

            <h3>8. Cuentas e identidad</h3>
              <p>
                Eres responsable de la actividad realizada desde tu cuenta y
                de mantener sus credenciales protegidas.
                No se permite suplantar a otros jugadores, miembros del Staff,
                representantes de StarlyMC ni a otras personas o entidades.
                No utilices cuentas alternativas para eludir sanciones,
                restricciones o medidas de seguridad.
                No compartas contraseñas ni códigos de acceso con otros
                usuarios o con supuestos miembros del equipo.
              </p>

            <h3>9. Publicidad y promoción</h3>
            <p>
              No está permitida la publicidad de otros servidores, tiendas,
              comunidades, servicios o enlaces promocionales sin autorización
              expresa del equipo. Tampoco se permite utilizar mensajes
              privados, nombres, carteles u otros medios del juego para
              realizar publicidad no autorizada.
            </p>

            <h3>10. Abuso de sistemas y rendimiento</h3>
              <p>
                No provoques lag de forma intencionada ni construyas sistemas
                cuyo propósito principal sea perjudicar el rendimiento o la
                estabilidad del servidor.
                No abuses de comandos, mecanismos, entidades, redstone,
                interacciones o funciones del servidor para interrumpir la
                experiencia de otros jugadores.
                No intentes acceder a funciones, permisos, datos o áreas que
                no estén habilitados para tu cuenta.
              </p>

            <h3>11. Indicaciones del equipo</h3>
            <p>
              Los jugadores deberán atender las indicaciones razonables del
              Staff relacionadas con la seguridad, el cumplimiento de las
              normas y la resolución de incidencias. Si no estás de acuerdo
              con una actuación, podrás solicitar una revisión mediante el
              procedimiento de apelación, sin obstaculizar deliberadamente la
              intervención del equipo.
            </p>

            <h3>12. Reportes y pruebas</h3>
              <p>
                Utiliza los canales de reporte para comunicar infracciones de
                forma clara y respetuosa.
                Aporta pruebas auténticas y sin manipular. No fabriques,
                recortes de forma engañosa ni alteres material para perjudicar
                a otro jugador.
                Cuando sea posible, incluye el contexto necesario para
                comprender lo ocurrido, así como la fecha aproximada y los
                nombres de los usuarios implicados.
                El equipo podrá solicitar información adicional si resulta
                necesaria para revisar el caso.
              </p>

            <h3>13. Sanciones</h3>
            <p>
              El incumplimiento de estas normas podrá dar lugar a una
              advertencia, mute, expulsión temporal, suspensión o expulsión
              permanente, según la gravedad y las circunstancias del caso.
              Las medidas podrán combinarse cuando resulte proporcionado.
              Para valorar una infracción se podrán tener en cuenta su
              intencionalidad, el daño causado, la reiteración, los antecedentes
              relevantes y la colaboración del usuario durante la revisión.
              El equipo podrá retirar objetos, dinero o ventajas cuando se
              acredite que proceden directamente de una infracción o de un
              abuso del sistema.
            </p>

            <h3>14. Apelaciones</h3>
            <p>
              Si consideras que una sanción es incorrecta o desproporcionada,
              podrás solicitar su revisión a través de los canales oficiales
              de soporte. Explica el motivo de la apelación y aporta la
              información que permita identificar la sanción y revisar el
              contexto.
              Como referencia general, las apelaciones deberán presentarse
              dentro de las 48 horas siguientes a la aplicación de la sanción.
              Las solicitudes recibidas fuera de ese plazo podrán no ser
              admitidas, salvo que existan circunstancias justificadas. La
              decisión se revisará atendiendo a la información disponible y a
              las circunstancias del caso.
              No abras solicitudes duplicadas ni contactes repetidamente con
              distintos miembros del equipo para obtener una respuesta
              diferente. Si necesitas aportar información nueva, hazlo en la
              solicitud original siempre que sea posible. La insistencia
              abusiva o el acoso al equipo podrán tratarse como una infracción
              independiente.
            </p>

            <h3>15. Aplicación y actualización</h3>
            <p>
              El equipo de StarlyMC podrá interpretar y aplicar estas normas
              atendiendo a su finalidad y a las circunstancias concretas de
              cada caso. Las decisiones deberán guardar relación con la
              conducta revisada y podrán ser objeto de apelación conforme a
              este documento.
              StarlyMC podrá modificar esta normativa para adaptarla a cambios
              en los modos de juego, sistemas, necesidades de la comunidad o
              requisitos legales. La versión publicada en esta página será la
              aplicable desde su entrada en vigor.
            </p>
          </section>

          {/* 02. NORMAS DE DISCORD */}
          <section id="discord" className="directrices-section">
            <span className="directrices-section-number">02</span>
            <h2>Normativas del servidor oficial de Discord</h2>
            <p>
              Estas normas regulan el comportamiento dentro del servidor
              oficial de Discord de StarlyMC. Se aplican a todos los miembros,
              tanto en canales públicos como en conversaciones, actividades y
              espacios gestionados por la comunidad.
            </p>

            <h3>1. Respeto y convivencia</h3>
              <p>
                Trata con respeto a todos los miembros. No se permiten
                insultos graves, amenazas, acoso, hostigamiento ni ataques
                personales.
                No se permite discriminar, promover el odio o incitar a la
                violencia contra personas o colectivos.
                Evita provocar discusiones de forma deliberada o continuar
                conflictos personales dentro de los canales de la comunidad.
                Las bromas no justifican el acoso, las amenazas ni la difusión
                de contenido destinado a humillar a otra persona.
              </p>

            <h3>2. Uso de los canales</h3>
              <p>
                Publica cada mensaje en el canal que corresponda y respeta las
                indicaciones fijadas en él.
                No desvíes conversaciones de forma reiterada ni interrumpas
                actividades, anuncios o sesiones de soporte.
                Utiliza los canales de sugerencias, reportes y soporte para
                sus finalidades específicas.
                No abuses de menciones a usuarios, roles o miembros del Staff.
                Las menciones deben tener una finalidad razonable.
              </p>

            <h3>3. Spam, flood y publicidad</h3>
              <p>
                No envíes mensajes repetidos, cadenas, bloques excesivos de
                texto, caracteres sin sentido ni contenido destinado a
                saturar los canales.
                No abuses de emojis, stickers, GIF, sonidos, menciones o
                mensajes en mayúsculas para llamar la atención de forma
                insistente.
                No publiques invitaciones a otros servidores, publicidad,
                promociones, enlaces de afiliación o contenido comercial sin
                autorización del equipo.
                No envíes mensajes promocionales no solicitados por privado a
                los miembros de la comunidad.
              </p>

            <h3>4. Contenido y enlaces</h3>
              <p>
                No compartas contenido sexual explícito, pornográfico,
                extremadamente violento o que infrinja la legislación
                aplicable.
                No publiques enlaces de phishing, malware, archivos
                sospechosos, páginas fraudulentas ni contenido diseñado para
                comprometer cuentas o dispositivos.
                No compartas material que promueva actividades ilegales o
                pueda poner en riesgo a otros miembros.
                Respeta las restricciones de contenido y edad establecidas
                por Discord y por cada canal.
              </p>

            <h3>5. Privacidad y datos personales</h3>
              <p>
                No publiques datos personales de otras personas sin una base
                legítima y su autorización cuando sea necesaria.
                Está prohibido divulgar direcciones, teléfonos, credenciales,
                conversaciones privadas o información identificativa con
                intención de acosar, amenazar o perjudicar.
                No compartas contraseñas, códigos de autenticación ni datos
                completos de tarjetas o métodos de pago en los canales de
                StarlyMC.
                Si necesitas comunicar información privada al equipo, utiliza
                los canales de soporte adecuados y comparte únicamente los
                datos necesarios.
              </p>

            <h3>6. Identidad y cuentas</h3>
              <p>
                No suplantes a miembros del Staff, representantes de StarlyMC,
                otros usuarios ni a personal de Discord.
                No utilices nombres, imágenes o perfiles destinados a engañar,
                amenazar o hacerse pasar por otra persona.
                No utilices cuentas alternativas para eludir sanciones,
                restricciones o medidas de moderación.
                Cada miembro es responsable de mantener protegida su cuenta y
                de la actividad que se realice desde ella.
              </p>

            <h3>7. Canales de voz</h3>
              <p>
                Mantén un comportamiento respetuoso y evita gritos, ruidos
                constantes, sonidos molestos o interrupciones deliberadas.
                No utilices soundboards, efectos de sonido ni herramientas
                similares para impedir que los demás puedan comunicarse.
                Respeta las indicaciones de moderación y las normas específicas
                de cada sala de voz.
                No grabes ni difundas conversaciones privadas de otros
                participantes sin contar con las autorizaciones necesarias.
              </p>

            <h3>8. Soporte y tickets</h3>
              <p>
                Describe tu problema de forma clara, respetuosa y con la
                información necesaria para que el equipo pueda ayudarte.
                No abras varios tickets para tratar el mismo asunto. Si
                necesitas añadir información, utiliza el ticket ya abierto.
                No utilices el soporte para realizar spam, presentar reportes
                falsos o presionar de forma abusiva a los miembros del equipo.
                El Staff nunca necesitará tu contraseña ni tus códigos de
                autenticación para revisar una incidencia.
              </p>

            <h3>9. Staff y moderación</h3>
            <p>
              Los miembros deberán respetar las indicaciones razonables del
              equipo relacionadas con la moderación, la seguridad y el
              funcionamiento de la comunidad. Si no estás de acuerdo con una
              actuación, podrás solicitar una revisión mediante los canales
              oficiales, aportando una explicación clara y evitando el
              hostigamiento o las discusiones reiteradas.
            </p>

            <h3>10. Seguridad de la comunidad</h3>
            <p>
              No organices raids, ataques coordinados, entradas masivas destinadas a interrumpir la comunidad ni actividades similares.
              No utilices bots, automatizaciones o integraciones sin autorización cuando puedan afectar al funcionamiento o a la seguridad del servidor.
              No intentes obtener permisos, acceder a canales restringidos o aprovechar errores de configuración.
              Comunica al equipo cualquier intento de estafa, phishing, suplantación o acceso no autorizado que detectes.
            </p>

            <h3>11. Sanciones y apelaciones</h3>
            <p>
              El incumplimiento de estas normas podrá dar lugar a una
              advertencia, eliminación de mensajes, timeout, expulsión
              temporal o expulsión permanente del servidor de Discord, según
              la gravedad, la reiteración y las circunstancias del caso.
            </p>
            <p>
              Si consideras que una medida de moderación es incorrecta, podrás
              solicitar su revisión a través de los canales oficiales de
              soporte. Explica lo ocurrido y aporta la información necesaria
              para identificar la actuación. Evita abrir solicitudes
              duplicadas o contactar repetidamente con distintos miembros del
              equipo por el mismo asunto.
            </p>

            <h3>12. Normas de Discord</h3>
            <p>
              Además de estas directrices, todos los miembros deberán cumplir
              los Términos del Servicio y las Normas de la Comunidad de
              Discord. StarlyMC podrá actuar ante conductas que vulneren
              dichas condiciones, aunque no aparezcan descritas de forma
              literal en esta página.
            </p>

            <h3>13. Actualizaciones</h3>
            <p>
              StarlyMC podrá modificar estas normas cuando sea necesario para
              mantener una comunidad segura y organizada. La versión vigente
              estará disponible en esta página y será aplicable desde su
              publicación.
            </p>
          </section>

          {/* 03. POLÍTICA DE COMPRAS */}
          <section id="compras" className="directrices-section">
            <span className="directrices-section-number">03</span>
            <h2>Política de compras</h2>
            <p>
              Esta política establece las condiciones aplicables a las compras
              realizadas a través de la tienda oficial de StarlyMC. Los
              productos ofrecidos son principalmente artículos y ventajas
              digitales destinados a utilizarse dentro de nuestro servidor de
              Minecraft.
            </p>

            <h3>Plataforma de compra</h3>
            <p>
              Las compras se realizan a través de nuestra tienda alojada en
              Tebex. El proceso de pago, la gestión de la transacción y los
              procedimientos correspondientes se encuentran sujetos también
              a las condiciones de la plataforma y del proveedor de pago.
            </p>
            <p>
              Puedes acceder a la tienda oficial desde el siguiente enlace: 
              <a
                href="https://buy-starlymc.tebex.io"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tienda oficial de StarlyMC
              </a>
            </p>

            <h3>Productos digitales</h3>
            <p>
              Los productos adquiridos pueden consistir en rangos, ventajas,
              permisos u otros beneficios digitales dentro del servidor. Estos
              productos no constituyen bienes físicos y no tienen valor
              monetario fuera de los servicios de StarlyMC. Las características
              concretas de cada producto serán las indicadas en la tienda en
              el momento de la compra.
            </p>

            <h3>Solicitudes de devolución</h3>
            <p>
              Si se produce un error durante una compra, no se recibe el
              producto adquirido, se realiza un cargo incorrecto o existe
              cualquier otra incidencia relacionada con el pago o la entrega,
              el usuario deberá ponerse en contacto con nuestro equipo de
              soporte para que podamos revisar el caso.
              Para facilitar la comprobación, se podrá solicitar información
              relacionada con la operación, como el nombre de usuario de
              Minecraft, el identificador del pedido o el justificante de
              compra. No envíes contraseñas ni datos completos de tarjetas
              bancarias.
            </p>

            <h3>Derecho de devolución</h3>
            <p>
              Como bien se indica en los términos y condiciones, no aceptamos
              devoluciones de ningún tipo ya que nuestros productos son
              únicamente digitales.
            </p>
            <p>
              La entrega o activación de un producto no implica por sí sola
              que el usuario pierda automáticamente todos sus derechos. Cada
              solicitud se examinará teniendo en cuenta la naturaleza del
              producto, el momento del suministro, los consentimientos
              obtenidos durante la compra y la legislación aplicable.
            </p>

            <h3>Compras incorrectas y productos entregados</h3>
            <p>
              Recomendamos comprobar cuidadosamente el producto seleccionado,
              el nombre de usuario destinatario y las características de la
              compra antes de completar el pago.
              Si se adquiere un producto por error, ponte en contacto con
              soporte lo antes posible. La posibilidad de cancelar, corregir o
              reembolsar la operación dependerá de las circunstancias de la
              compra y de los derechos que reconozca la legislación aplicable.
            </p>

            <h3>Productos no recibidos o incidencias técnicas</h3>
            <p>
              Si un producto no aparece correctamente en la cuenta destinataria,
              el usuario deberá contactar con soporte antes de realizar una
              nueva compra. Nuestro equipo comprobará la operación y, cuando
              sea posible, resolverá el problema de entrega.
              Si no fuera posible entregar el producto adquirido o resolver la
              incidencia, se valorará la solución que corresponda conforme a
              las condiciones de compra y a la normativa aplicable.
            </p>

            <h3>Disputas y reclamaciones de pago</h3>
            <p>
              Si tienes un problema con una compra, te recomendamos contactar
              con soporte para que podamos revisar la operación. También
              conservas el derecho a utilizar los procedimientos de
              reclamación o disputa que ofrezcan la plataforma de pago y las
              autoridades competentes.
              La presentación de una reclamación o disputa de buena fe no
              supondrá por sí misma una infracción de las normas de StarlyMC
              ni dará lugar automáticamente a una sanción o inclusión en una
              lista de bloqueo. Cualquier posible actuación relacionada con
              un fraude deberá basarse en hechos concretos y revisarse
              individualmente.
            </p>

            <h3>Derechos del consumidor</h3>
            <p>
              Nada de lo indicado en esta política pretende eliminar, limitar
              o sustituir los derechos que la legislación de protección de
              consumidores y usuarios reconozca de forma obligatoria,
              incluidos los derechos relacionados con la falta de conformidad,
              la falta de entrega o el incumplimiento de las condiciones
              contractuales.
              Las solicitudes que correspondan serán tramitadas conforme a la
              normativa aplicable y a los procedimientos de la plataforma de
              pago.
            </p>

            <h3>Contacto</h3>
            <p>
              Para cualquier consulta relacionada con una compra, devolución o una
              reclamación, puedes contactar con nosotros a través de:
            </p>
            <p>
              <strong>Correo de soporte:</strong>{" "}
              <a href="mailto:soporte@starlymc.net">soporte@starlymc.net</a>
            </p>
            <p>
              <strong>Correo legal:</strong>{" "}
              <a href="mailto:legal@starlymc.net">legal@starlymc.net</a>
            </p>
          </section>

          {/* 04. INFORMACIÓN LEGAL */}
          <section id="legal" className="directrices-section">
            <span className="directrices-section-number">04</span>
            <h2>Información legal</h2>
            <p>
              En este apartado se recoge la información relativa a la
              titularidad, naturaleza y condiciones legales de los servicios
              y contenidos ofrecidos por StarlyMC.
            </p>

            <h3>Datos identificativos</h3>
            <p>
              En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios
              de la Sociedad de la Información y de Comercio Electrónico
              (LSSI-CE), se facilita la siguiente información, que deberá
              usarse solo en el exclusivo caso de necesitar contactar con el
              responsable por algún motivo legal.
            </p>
            <p>
              <strong>Titular:</strong> [Protegido por privacidad]
            </p>
            <p>
              <strong>NIF/CIF:</strong> No aplicable, empresa no registrada.
            </p>
            <p>
              <strong>Domicilio o dirección legal:</strong> [Protegido por privacidad]
            </p>
            <p>
              <strong>Correo electrónico:</strong>{" "}
              <a href="mailto:legal@starlymc.net">legal@starlymc.net</a>
            </p>
            <p>
              <strong>Registro público:</strong> No aplicable, empresa no registrada.
            </p>
            <p>
              Algunos de los datos de la sección superior no están mostrados, como se podrá comprender
              por razones de privacidad.
              En caso de que exista la necesidad expresa de presentar una demanda, reclamación o
              de ponerse en contacto por razones legales o administrativas con el responsable
              directo, se reitera que se puede contactar con él para obtener más información
              a la dirección de correo electrónico de la compañía legal@starlymc.net, gracias.
            </p>

            <h3>Naturaleza del proyecto</h3>
            <p>
              StarlyMC es un proyecto independiente dedicado a la creación y
              gestión de una comunidad de juego en línea basada en Minecraft.
              El proyecto ofrece servicios relacionados con el acceso al
              servidor, la participación en la comunidad y la adquisición
              voluntaria de productos digitales.
            </p>

            <h3>Descargo de responsabilidad y falta de afiliación</h3>
            <p>
              StarlyMC y su sitio web son proyectos independientes. No estamos
              afiliados, asociados, patrocinados ni respaldados de ninguna
              forma por Mojang AB, Mojang Studios, Microsoft Corporation ni
              ninguna de sus filiales o divisiones.
              Minecraft es una marca y propiedad intelectual de sus
              respectivos titulares. Todos los derechos sobre el juego, su
              nombre, logotipos, contenido, código y recursos pertenecen
              exclusivamente a sus propietarios.
              El uso de la denominación Minecraft en este sitio web y en los
              contenidos de StarlyMC se realiza únicamente con fines
              descriptivos y para identificar la plataforma de juego en la que
              se desarrolla nuestra comunidad. Dicho uso no implica ninguna
              relación oficial con Mojang AB o Microsoft.
            </p>
            <p>
              Si consideras que algún contenido de StarlyMC puede vulnerar
              derechos de propiedad intelectual, puedes comunicarlo a través
              de <a href="mailto:legal@starlymc.net">legal@starlymc.net</a>,
              indicando el contenido afectado y los motivos de la solicitud,
              para que podamos revisarlo.
            </p>

            <h3>Uso del sitio web</h3>
            <p>
              El usuario se compromete a utilizar este sitio web de forma
              responsable, respetando la legislación aplicable y los derechos
              de terceros. Queda prohibido utilizarlo con fines ilícitos,
              fraudulentos o que puedan perjudicar su funcionamiento.
            </p>
          </section>

          {/* 05. POLÍTICA DE PRIVACIDAD */}
          <section id="privacidad" className="directrices-section">
            <span className="directrices-section-number">05</span>
            <h2>Política de privacidad</h2>
            <p>
              En StarlyMC respetamos la privacidad de nuestros usuarios. Esta
              política explica qué información puede tratarse durante el uso
              del sitio web, el servidor de Minecraft, la tienda y los canales
              oficiales de la comunidad.
            </p>

            <h3>Responsable del tratamiento</h3>
            <p>
              El responsable del tratamiento de los datos personales será el
              titular de StarlyMC, cuyos datos identificativos y de contacto
              deberán figurar en el apartado de Información legal de esta
              documentación.
            </p>
            <p>
              Para consultas relacionadas con la privacidad puedes escribir a:
              {" "}
              <a href="mailto:legal@starlymc.net">legal@starlymc.net</a>.
            </p>

            <h3>Datos que pueden tratarse</h3>
            <p>
              Dependiendo de los servicios utilizados y de las interacciones
              del usuario con StarlyMC, pueden tratarse las siguientes
              categorías de información:
            </p>
            <p>
              El nombre de usuario, identificador UUID, dirección IP y
              datos técnicos de conexión, datos de moderación, como sanciones,
              advertencias, historial de incidencias y pruebas relacionadas 
              con el cumplimiento de las normas, comunicaciones facilitadas 
              voluntariamente al contactar con soporte o administración,
              datos de compra, como pedidos, productos adquiridos e identificadores
              de transacciones gestionados a través de la tienda, datos técnicos 
              de navegación necesarios para el funcionamiento y la seguridad
              del sitio web, datos de Discord, como identificadores, información
              visible de la cuenta y mensajes facilitados al interactuar con
              la comunidad o solicitar soporte.
            </p>
            
            <h3>Finalidades del tratamiento</h3>
            <p>La información podrá utilizarse, según corresponda, para:</p>
            <p>
              Gestionar el acceso y funcionamiento del servidor,
              identificar cuentas y mantener la seguridad de la comunidad,
              aplicar las normas y gestionar posibles infracciones,
              atender consultas, reclamaciones y solicitudes de soporte,
              comprobar compras y resolver incidencias de entrega,
              prevenir actividades fraudulentas, abusos y accesos no autorizados,
              mantener la seguridad técnica y prevenir usos indebidos de los servicios,
              cumplir las obligaciones legales que resulten aplicables.
            </p>
            <p>
              También queda aclarado que estos datos se obtienen y conservan únicamente
              para las funciones dichas anteriormente. El equipo de administración 
              no hará ningún tipo de uso que no esté expresado ya en esta página. 
              Por ende, sus datos se guardan conforme a las normativas vigentes y no
              salen de nuestras plataformas.
            </p>

            <h3>Base jurídica</h3>
            <p>
              El tratamiento de los datos se realizará únicamente cuando exista
              una base jurídica válida, como la ejecución de una relación
              contractual o precontractual, el cumplimiento de obligaciones
              legales, el interés legítimo del responsable o el consentimiento
              del usuario cuando sea necesario. La base aplicable dependerá
              de la finalidad concreta del tratamiento.
            </p>

            <h3>Conservación de los datos</h3>
            <p>
              Los datos se conservarán durante el tiempo necesario para cumplir
              la finalidad para la que fueron recogidos y, posteriormente,
              durante los plazos exigidos por las obligaciones legales o para
              atender posibles responsabilidades.
              Los periodos concretos de conservación dependerán del tipo de
              información y de la finalidad correspondiente. Cuando los datos
              dejen de ser necesarios, serán eliminados o debidamente
              anonimizados, cuando proceda.
            </p>

            <h3>Servicios y plataformas externas</h3>
            <p>
              Para utilizar determinadas funciones de StarlyMC, el usuario
              puede interactuar con plataformas externas, por ejemplo, la
              tienda oficial o el servicio de comunicación de la comunidad.
              Dichas plataformas pueden tratar datos personales conforme a sus
              propias políticas y condiciones.
              Cuando intervengan terceros que traten datos por cuenta del
              responsable, su relación y las garantías correspondientes
              deberán establecerse conforme a la normativa de protección de
              datos. La información concreta sobre destinatarios, encargados
              del tratamiento y posibles transferencias internacionales se
              facilitará de acuerdo con los servicios que estén efectivamente
              activos y los tratamientos realizados.
            </p>

            <h3>Pagos y datos bancarios</h3>
            <p>
              Las compras se realizan mediante la plataforma de Tebex y los
              proveedores de pago disponibles durante el proceso de compra.
              StarlyMC no solicita que los usuarios envíen datos completos de
              tarjetas bancarias por correo electrónico, Discord o los
              sistemas de soporte.
              Para conocer cómo se gestionan los datos durante el pago, el
              usuario deberá consultar también las políticas y condiciones de
              privacidad de las plataformas y proveedores que intervengan en
              la transacción.
            </p>

            <h3>Derechos de los usuarios</h3>
            <p>
              Cuando resulte aplicable la normativa de protección de datos,
              los usuarios podrán ejercer los derechos de acceso,
              rectificación, supresión, oposición, limitación del tratamiento
              y portabilidad, así como retirar el consentimiento cuando el
              tratamiento se base en él.
            </p>
            <p>
              Para ejercer estos derechos, puedes enviar una solicitud a
              {" "}
              <a href="mailto:legal@starlymc.net">legal@starlymc.net</a>,
              indicando el derecho que deseas ejercer y aportando la
              información necesaria para verificar tu identidad.
            </p>

            <h3>Seguridad</h3>
            <p>
              StarlyMC adopta medidas técnicas y organizativas razonables
              destinadas a proteger la información frente a accesos no
              autorizados, pérdida, alteración o divulgación indebida. No
              obstante, ningún sistema conectado a Internet puede garantizar
              una seguridad absoluta.
            </p>

            <h3>Menores de edad</h3>
            <p>
              Los usuarios deberán respetar los requisitos de edad y las
              condiciones establecidos por las plataformas que utilicen.
              Cuando el tratamiento de datos de menores requiera autorización
              de sus representantes legales, se actuará conforme a la
              normativa aplicable.
            </p>

            <h3>Modificaciones</h3>
            <p>
              Esta política podrá actualizarse cuando cambien los servicios,
              los procedimientos de tratamiento o las obligaciones legales
              aplicables. La versión vigente estará disponible en esta página.
            </p>
          </section>

          {/* 06. TÉRMINOS Y CONDICIONES */}
          <section id="tos" className="directrices-section">
            <span className="directrices-section-number">06</span>
            <h2>Términos y condiciones</h2>
            <p>
              Los presentes términos regulan el acceso y la utilización de
              los servicios ofrecidos por StarlyMC, incluyendo el sitio web,
              el servidor de Minecraft, los canales de la comunidad y la
              tienda oficial.
            </p>

            <h3>Aceptación de los términos</h3>
            <p>
              El acceso o utilización de los servicios implica el conocimiento
              de estas condiciones y el compromiso de respetarlas. Si el
              usuario no está de acuerdo con ellas, deberá abstenerse de
              utilizar los servicios correspondientes.
            </p>

            <h3>Acceso y cuentas de usuario</h3>
            <p>
              Para acceder al servidor de Minecraft, el usuario deberá
              disponer de una cuenta válida del juego y cumplir los requisitos
              técnicos y de acceso establecidos por la plataforma y por
              StarlyMC.
              El usuario es responsable de mantener la seguridad de sus
              cuentas y de cualquier actividad realizada a través de ellas.
              Si detecta un acceso no autorizado, deberá comunicarlo al
              servicio correspondiente.
            </p>

            <h3>Normas de comportamiento</h3>
            <p>
              Todos los usuarios deberán respetar las normas específicas del
              servidor de Minecraft y del canal oficial de Discord. Estas
              normas forman parte de las condiciones de utilización de la
              comunidad.
              StarlyMC podrá adoptar medidas de moderación cuando se produzcan
              incumplimientos, comportamientos abusivos, actividades
              fraudulentas o acciones que perjudiquen a otros usuarios o al
              funcionamiento de los servicios.
            </p>

            <h3>Moderación y sanciones</h3>
            <p>
              El equipo de Staff y Administración podrá revisar incidencias
              y aplicar las medidas previstas en las normas correspondientes.
              La gravedad de la conducta, sus circunstancias y los antecedentes
              podrán tenerse en cuenta al valorar cada caso.
              Las sanciones y sus procedimientos específicos se encuentran
              desarrollados en el apartado de Normas de Minecraft y en el
              apartado de Normas de Discord, según el servicio afectado.
            </p>

            <h3>Tienda y productos digitales</h3>
            <p>
              StarlyMC puede ofrecer productos digitales y ventajas opcionales
              mediante su tienda oficial. Las características, precios,
              condiciones y contenido de cada producto serán los indicados en
              el momento de la compra.
              La adquisición de un producto no concede al usuario derechos de
              propiedad sobre el servidor, sus sistemas, recursos o elementos
              digitales. Los productos se destinan exclusivamente al uso
              previsto dentro de los servicios de StarlyMC.
            </p>

            <h3>Pagos y devoluciones</h3>
            <p>
              Las operaciones de compra se realizan a través de Tebex y de los
              proveedores de pago disponibles. Las solicitudes relacionadas
              con compras, errores de entrega o devoluciones se regirán por la
              Política de devoluciones y por los derechos que reconozca la
              legislación aplicable.
              Los usuarios podrán utilizar los mecanismos de reclamación o
              disputa ofrecidos por la plataforma de pago. La presentación de
              una disputa no supondrá por sí misma una infracción ni una
              sanción automática por parte de StarlyMC.
            </p>

            <h3>Aceptación de la negación del derecho de desistimiento</h3>
            <p>
              Como es expresado anteriormente en esta página, nuestros productos
              son virtuales y de entrega inmediata por lo que no son reembolsables
              ya que no se puede demostrar íntegramente que no fueron utilizados.
              Esta página está disponible las 24 horas del dia por lo que a la hora
              de realizar una compra en nuestra tienda (buy.starlymc.net) queda
              constancia bajo cualquier circunstancia que todo usuario ha aceptado
              y por lo tanto leído expresamente estos términos.
              En ellos, consta esta cláusula donde el usuario acepta también de forma
              previa al pago su aceptación de desistir al derecho de desistimiento y
              devolución de qualquier producto adquirido.
              Por lo tanto, no se aceptará ninguna solicitud dedicada a la devolución
              de los mismos productos.
            </p>

            <h3>Disponibilidad y mantenimiento</h3>
            <p>
              StarlyMC podrá realizar tareas de mantenimiento, actualizaciones,
              cambios técnicos o intervenciones necesarias para garantizar el
              funcionamiento y la seguridad de sus servicios.
              No se garantiza que el sitio web, el servidor o los servicios
              asociados permanezcan disponibles de forma ininterrumpida o
              libres de errores. Se procurará restablecer el funcionamiento
              normal cuando se produzcan incidencias.
            </p>
            <p>
             Tampoco se asegura que StarlyMC y sus integridades vayan a funcionar para
             siempre por lo que el servicio se reserva el derecho de cerrar sus sistemas
             temporal o permanentemente bajo cualquier condición.
             Dicho eso, queda aclarado también que el usuario acepta perder el acceso a los
             productos o servicios adquiridos en caso de cierre. Tampoco recibirá ningún
             tipo de devolución o compensación económica como ya está aclarado en nuestra
             política de devoluciones.
            </p>

            <h3>Propiedad intelectual</h3>
            <p>
              Los elementos originales de StarlyMC, incluyendo sus diseños,
              textos, logotipos, recursos gráficos y desarrollos propios,
              estarán protegidos por los derechos de propiedad intelectual
              que correspondan.
              Queda prohibida su reproducción, distribución o utilización no
              autorizada cuando dicha utilización infrinja los derechos de
              sus titulares.
            </p>

            <h3>Modificaciones de los servicios y condiciones</h3>
            <p>
              StarlyMC podrá modificar, actualizar o reorganizar sus servicios
              y estas condiciones cuando resulte necesario por motivos
              técnicos, operativos, de seguridad o legales. Las modificaciones
              relevantes se publicarán en esta página o se comunicarán por
              los canales disponibles cuando corresponda.
            </p>

            <h3>Limitación y alcance de la responsabilidad</h3>
            <p>
              Nada de lo establecido en estos términos excluye o limita la
              responsabilidad cuando dicha exclusión o limitación no esté
              permitida por la legislación aplicable. En particular, se
              respetarán los derechos irrenunciables que correspondan a los
              consumidores y usuarios.
            </p>

            <h3>Legislación aplicable</h3>
            <p>
              Estas condiciones se interpretarán conforme a la legislación que
              resulte aplicable. Cuando el usuario tenga la condición de
              consumidor, se respetarán las normas imperativas de protección
              al consumidor que correspondan.
            </p>

            <h3>Contacto</h3>
            <p>
              Para cualquier consulta relacionada con estas condiciones,
              puedes contactar con StarlyMC a través de
              {" "}
              <a href="mailto:legal@starlymc.net">legal@starlymc.net</a>.
            </p>
          </section>

          <footer className="directrices-footer">
            © {new Date().getFullYear()} StarlyMC. Todos los derechos reservados.
          </footer>
        </div>
      </main>
    </div>
  );
}
