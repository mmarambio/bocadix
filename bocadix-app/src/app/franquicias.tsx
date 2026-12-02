import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Dix } from '@/components/Dix';
import { Btn, Card, Container, Eyebrow, H1, H2, Header, Logo, P, Row, Section, useIsWide } from '@/components/ui';
import { useSectionScroll } from '@/components/useSectionScroll';
import { colors, fonts } from '@/theme';

type SectionKey = 'modelo' | 'inversion' | 'pasos' | 'preguntas' | 'contacto';

const damos = [
  'La marca Bocadix, Dix y todo el packaging.',
  'El producto elaborado, siempre igual en todas las cocinas.',
  'Capacitación para preparar, armar y despachar.',
  'Alta y gestión en apps de delivery y redes.',
  'Acompañamiento en la apertura.',
];

const ponés = [
  'Ganas de tener tu propio negocio en tu barrio.',
  'Un espacio que cumpla con la habilitación [A DEFINIR].',
  'Tiempo para atender pedidos en los horarios fuertes.',
  'La inversión inicial.',
];

const numeros = [
  { label: 'INVERSIÓN INICIAL', value: '[A DEFINIR]', bg: colors.amarillo },
  { label: 'CANON DE INGRESO', value: '[A DEFINIR]', bg: colors.blanco },
  { label: 'REGALÍAS MENSUALES', value: '[A DEFINIR]', bg: colors.blanco },
  { label: 'ESPACIO MÍNIMO', value: '[A DEFINIR] m²', bg: colors.blanco },
];

const pasos = ['Completás el formulario', 'Primera charla', 'Evaluamos tu zona', 'Capacitación', '¡Abrís tu Bocadix!'];

const faqs = [
  {
    q: '¿Necesito experiencia en gastronomía?',
    a: 'No. Te capacitamos en todo el proceso: recepción del producto, terminación, armado de boxes, despacho y atención en las apps.',
  },
  {
    q: '¿Lo puedo hacer desde mi casa?',
    a: 'Depende de la habilitación de cada municipio. Lo evaluamos juntos en la primera charla. [A DEFINIR]',
  },
  {
    q: '¿Qué zonas están disponibles?',
    a: 'Empezamos por zona norte del Gran Buenos Aires y vamos sumando zonas. Contanos dónde estás. [A DEFINIR]',
  },
  { q: '¿Cuánto tiempo lleva abrir?', a: 'Desde la firma hasta la apertura, aproximadamente [A DEFINIR] semanas.' },
];

const espacios = ['Sí, ya tengo', 'Lo estoy buscando', 'Todavía no'];

export default function Franquicias() {
  const wide = useIsWide();
  const { scrollRef, register, scrollTo } = useSectionScroll<SectionKey>();
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);
  const [espacio, setEspacio] = useState(espacios[0]);

  return (
    <ScrollView ref={scrollRef} style={{ backgroundColor: colors.crema }}>
      <Header
        items={[
          { label: 'Inicio', href: '/' },
          { label: 'El modelo', onPress: () => scrollTo('modelo') },
          { label: 'Inversión', onPress: () => scrollTo('inversion') },
          { label: 'Pasos', onPress: () => scrollTo('pasos') },
          { label: 'Preguntas', onPress: () => scrollTo('preguntas') },
        ]}
        cta={{ label: 'Quiero mi franquicia', onPress: () => scrollTo('contacto'), variant: 'yellow' }}
      />

      {/* Portada */}
      <View style={{ backgroundColor: colors.negro }}>
        <Container style={[styles.heroInner, { paddingVertical: wide ? 80 : 52 }]}>
          <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 520, gap: 20 }}>
            <Eyebrow bg={colors.amarillo}>FRANQUICIAS BOCADIX</Eyebrow>
            <H1 color={colors.amarillo}>Tu cocina, tu barrio, tu Bocadix</H1>
            <P style={{ color: colors.crema, fontSize: 19, lineHeight: 29, maxWidth: 560 }}>
              Abrí una mini cocina de despacho y vendé por apps con una marca que ya tiene receta, packaging y
              clientes esperando la próxima juntada.
            </P>
            <Row gap={14}>
              <Btn label="Quiero más información" variant="yellow" onPress={() => scrollTo('contacto')} />
              <Btn label="Ver cómo funciona" variant="outlineLight" onPress={() => scrollTo('modelo')} />
            </Row>
          </View>
          <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 300, alignItems: 'center' }}>
            <View style={[styles.heroCircle, { width: wide ? 340 : 260, height: wide ? 340 : 260 }]}>
              <Dix size={wide ? 260 : 200} />
            </View>
          </View>
        </Container>
      </View>

      {/* Modelo */}
      <Section onLayout={register('modelo')}>
        <View style={{ gap: 8 }}>
          <H2>Cómo es el modelo</H2>
          <P style={{ color: colors.texto2 }}>Una cocina chica, un producto resuelto y la venta en las apps.</P>
        </View>
        <Row>
          <Card>
            <Text style={styles.bigNum}>01</Text>
            <Text style={styles.cardTitle}>Mini cocina de despacho</Text>
            <P style={styles.cardText}>
              Sin salón ni mozos: un espacio chico, pensado solo para preparar y despachar pedidos.
            </P>
          </Card>
          <Card bg={colors.amarillo}>
            <Text style={styles.bigNum}>02</Text>
            <Text style={styles.cardTitle}>Producto listo</Text>
            <P style={[styles.cardText, { color: colors.negro }]}>
              Los bocaditos llegan elaborados desde nuestra producción. Vos los terminás en tu cocina y salen
              calentitos, listos para comer.
            </P>
          </Card>
          <Card>
            <Text style={styles.bigNum}>03</Text>
            <Text style={styles.cardTitle}>Venta por apps</Text>
            <P style={styles.cardText}>
              PedidosYa, otras apps de delivery y WhatsApp, con la cuenta y la presencia de marca ya armadas.
            </P>
          </Card>
        </Row>
      </Section>

      {/* Qué damos / qué ponés */}
      <Section bg={colors.blanco} bordered style={styles.twoCols}>
        <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 420, gap: 18 }}>
          <H2>Qué te damos</H2>
          {damos.map((t) => (
            <View key={t} style={styles.listItem}>
              <View style={[styles.dot, { backgroundColor: colors.amarillo, borderWidth: 2 }]} />
              <P style={styles.listText}>{t}</P>
            </View>
          ))}
        </View>
        <View style={[styles.ponesBox, { flexGrow: 1, flexShrink: 1, flexBasis: 420 }]}>
          <H2>Qué ponés vos</H2>
          {ponés.map((t) => (
            <View key={t} style={styles.listItem}>
              <View style={[styles.dot, { backgroundColor: colors.negro }]} />
              <P style={styles.listText}>{t}</P>
            </View>
          ))}
        </View>
      </Section>

      {/* Números */}
      <Section onLayout={register('inversion')}>
        <View style={{ gap: 8 }}>
          <H2>Los números</H2>
          <P style={{ color: colors.texto2 }}>Valores preliminares, se confirman en la primera charla.</P>
        </View>
        <Row gap={20}>
          {numeros.map((n) => (
            <Card key={n.label} bg={n.bg} basis={240} style={{ borderRadius: 24, gap: 6 }}>
              <Text style={styles.numLabel}>{n.label}</Text>
              <Text style={styles.numValue}>{n.value}</Text>
            </Card>
          ))}
        </Row>
      </Section>

      {/* Pasos */}
      <Section bg={colors.kraft} bordered onLayout={register('pasos')}>
        <H2>De la idea a tu cocina</H2>
        <Row gap={16}>
          {pasos.map((p, i) => (
            <Card
              key={p}
              basis={180}
              bg={i === pasos.length - 1 ? colors.amarillo : colors.blanco}
              style={{ borderRadius: 22, padding: 22, gap: 8, minWidth: 160 }}
            >
              <Text style={[styles.bigNum, { fontSize: 40 }]}>{i + 1}</Text>
              <Text style={[styles.cardTitle, { fontSize: 17 }]}>{p}</Text>
            </Card>
          ))}
        </Row>
      </Section>

      {/* Preguntas */}
      <Section onLayout={register('preguntas')} style={{ maxWidth: 900, gap: 16 }}>
        <H2>Preguntas frecuentes</H2>
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <View key={f.q} style={styles.faq}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
                onPress={() => setOpen(isOpen ? -1 : i)}
                style={styles.faqHead}
              >
                <Text style={styles.faqQ}>{f.q}</Text>
                <Text style={styles.faqSign}>{isOpen ? '–' : '+'}</Text>
              </Pressable>
              {isOpen ? <P style={styles.faqA}>{f.a}</P> : null}
            </View>
          );
        })}
      </Section>

      {/* Contacto */}
      <View
        onLayout={register('contacto')}
        style={{ backgroundColor: colors.amarillo, borderTopWidth: 3, borderColor: colors.negro }}
      >
        <Container style={[styles.contactRow, { paddingVertical: wide ? 88 : 56 }]}>
          <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 340, gap: 16 }}>
            <H2>¿Hablamos?</H2>
            <P style={{ fontSize: 18, lineHeight: 28 }}>
              Dejanos tus datos y te contamos todo sobre la franquicia Bocadix.
            </P>
            <Dix size={200} />
          </View>
          <View style={[styles.form, { flexGrow: 1, flexShrink: 1, flexBasis: 460 }]}>
            {sent ? (
              <View style={{ gap: 12, paddingVertical: 24, alignItems: 'flex-start' }}>
                <Text style={styles.thanks}>¡Gracias!</Text>
                <P>Recibimos tus datos. Te contactamos en los próximos días para la primera charla.</P>
                <Btn label="Enviar otra consulta" variant="light" onPress={() => setSent(false)} />
              </View>
            ) : (
              <View style={{ gap: 16 }}>
                <Field label="Nombre y apellido" />
                <Row gap={16}>
                  <Field label="Email" keyboardType="email-address" flex />
                  <Field label="Teléfono" keyboardType="phone-pad" flex />
                </Row>
                <Field label="Localidad" />
                <View style={{ gap: 8 }}>
                  <Text style={styles.label}>¿Tenés un espacio?</Text>
                  <Row gap={8}>
                    {espacios.map((e) => {
                      const active = espacio === e;
                      return (
                        <Pressable
                          key={e}
                          accessibilityRole="radio"
                          accessibilityState={{ checked: active }}
                          onPress={() => setEspacio(e)}
                          style={[styles.option, active && { backgroundColor: colors.negro }]}
                        >
                          <Text style={[styles.optionText, active && { color: colors.amarillo }]}>{e}</Text>
                        </Pressable>
                      );
                    })}
                  </Row>
                </View>
                <Field label="Contanos un poco de vos" multiline />
                <View style={{ alignSelf: 'flex-start' }}>
                  <Btn label="Quiero mi franquicia" fg={colors.amarillo} onPress={() => setSent(true)} />
                </View>
              </View>
            )}
          </View>
        </Container>
      </View>

      <View style={{ backgroundColor: colors.negro }}>
        <Container style={styles.footerInner}>
          <Logo size={44} color={colors.amarillo} />
          <Text style={styles.footerSmall}>© 2026 Bocadix · [EMAIL DE FRANQUICIAS]</Text>
        </Container>
      </View>
    </ScrollView>
  );
}

function Field({
  label,
  multiline,
  flex,
  keyboardType,
}: {
  label: string;
  multiline?: boolean;
  flex?: boolean;
  keyboardType?: 'email-address' | 'phone-pad';
}) {
  return (
    <View style={[{ gap: 6 }, flex && { flexGrow: 1, flexShrink: 1, flexBasis: 200 }]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        style={[styles.input, multiline && { minHeight: 96, paddingTop: 12, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  heroInner: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 40 },
  heroCircle: { borderRadius: 999, backgroundColor: colors.amarillo, alignItems: 'center', justifyContent: 'center' },
  bigNum: { fontFamily: fonts.brush, fontSize: 44, color: colors.negro },
  cardTitle: { fontFamily: fonts.black, fontSize: 22, color: colors.negro },
  cardText: { fontSize: 16, lineHeight: 25, color: colors.texto2 },
  twoCols: { flexDirection: 'row', flexWrap: 'wrap', gap: 32 },
  ponesBox: {
    gap: 18,
    backgroundColor: colors.crema,
    borderWidth: 2,
    borderColor: colors.negro,
    borderRadius: 28,
    padding: 32,
  },
  listItem: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  dot: { width: 24, height: 24, borderRadius: 12, borderColor: colors.negro, marginTop: 1 },
  listText: { flex: 1, fontSize: 17 },
  numLabel: { fontFamily: fonts.black, fontSize: 12, letterSpacing: 2, color: colors.negro },
  numValue: { fontFamily: fonts.brush, fontSize: 40, color: colors.negro },
  faq: { backgroundColor: colors.blanco, borderWidth: 2, borderColor: colors.negro, borderRadius: 20, overflow: 'hidden' },
  faqHead: {
    minHeight: 64,
    paddingHorizontal: 22,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  faqQ: { flex: 1, fontFamily: fonts.black, fontSize: 17, color: colors.negro },
  faqSign: { fontFamily: fonts.black, fontSize: 26, color: colors.negro },
  faqA: { paddingHorizontal: 22, paddingBottom: 20, color: colors.texto2, fontSize: 16, lineHeight: 25 },
  contactRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' },
  form: { backgroundColor: colors.blanco, borderWidth: 3, borderColor: colors.negro, borderRadius: 28, padding: 28 },
  label: { fontFamily: fonts.bold, fontSize: 14, color: colors.negro },
  input: {
    minHeight: 48,
    borderWidth: 2,
    borderColor: colors.negro,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.negro,
    backgroundColor: colors.blanco,
  },
  option: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: colors.negro,
    borderRadius: 999,
    justifyContent: 'center',
  },
  optionText: { fontFamily: fonts.bold, fontSize: 14, color: colors.negro },
  thanks: { fontFamily: fonts.brush, fontSize: 52, color: colors.negro },
  footerInner: {
    paddingVertical: 28,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  footerSmall: { fontFamily: fonts.body, fontSize: 13, color: colors.crema },
});
