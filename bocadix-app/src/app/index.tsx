import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Dix } from '@/components/Dix';
import {
  Btn,
  Card,
  Container,
  Eyebrow,
  H1,
  H2,
  Header,
  Logo,
  NumberBadge,
  P,
  Row,
  Section,
  useIsWide,
} from '@/components/ui';
import { useSectionScroll } from '@/components/useSectionScroll';
import { colors, fonts } from '@/theme';

type SectionKey = 'como' | 'boxes' | 'juntadas' | 'nosotros' | 'comprar';

const juntadas = [
  { label: 'El partido', bg: colors.amarillo, fg: colors.negro },
  { label: 'El cumple', bg: colors.blanco, fg: colors.negro },
  { label: 'La previa', bg: colors.kraft, fg: colors.negro },
  { label: 'La oficina', bg: colors.blanco, fg: colors.negro },
  { label: 'El domingo', bg: colors.amarillo, fg: colors.negro },
  { label: 'Porque sí', bg: colors.negro, fg: colors.amarillo },
];

const canales = [
  { title: 'PedidosYa', text: 'Delivery en tu zona. Buscanos como Bocadix.', bg: colors.blanco },
  { title: 'Pedido programado', text: 'Reservá tu box para el día y la hora de tu juntada.', bg: colors.blanco },
  { title: 'Nuestra cocina', text: 'Retiro en San Fernando – Martínez. [DIRECCIÓN] · [HORARIOS]', bg: colors.blanco },
  { title: 'WhatsApp', text: 'Pedidos para eventos y presupuestos. [NÚMERO]', bg: colors.amarillo },
];

export default function Inicio() {
  const wide = useIsWide();
  const { scrollRef, register, scrollTo } = useSectionScroll<SectionKey>();

  return (
    <ScrollView ref={scrollRef} style={{ backgroundColor: colors.crema }}>
      <Header
        items={[
          { label: 'Cómo funciona', onPress: () => scrollTo('como') },
          { label: 'Boxes', onPress: () => scrollTo('boxes') },
          { label: 'Juntadas', onPress: () => scrollTo('juntadas') },
          { label: 'Nosotros', onPress: () => scrollTo('nosotros') },
          { label: 'Dónde comprar', onPress: () => scrollTo('comprar') },
        ]}
        cta={{ label: 'Franquicias', href: '/franquicias' }}
      />

      {/* Portada */}
      <View style={[styles.hero, { backgroundColor: colors.amarillo }]}>
        <Container style={[styles.heroInner, { paddingVertical: wide ? 72 : 48 }]}>
          <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 460, gap: 20 }}>
            <Eyebrow>BOCADITOS PARA COMPARTIR</Eyebrow>
            <H1>Bocaditos que arman la juntada</H1>
            <P style={{ fontSize: 19, lineHeight: 29, maxWidth: 520 }}>
              Croquetas, empanaditas y milanesitas de receta casera, en box listos para compartir. Llegan calentitos
              y listos para comer, directo a la mesa de todos.
            </P>
            <Row gap={14}>
              <Btn label="Pedí tu box" onPress={() => scrollTo('comprar')} />
              <Btn label="Ver los boxes" variant="light" onPress={() => scrollTo('boxes')} />
            </Row>
          </View>
          <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 320, alignItems: 'center' }}>
            <View style={[styles.heroCircle, { width: wide ? 400 : 300, height: wide ? 400 : 300 }]}>
              <Dix size={wide ? 310 : 230} />
            </View>
            <View style={styles.hello}>
              <Text style={styles.helloText}>¡Hola, soy Dix!</Text>
            </View>
          </View>
        </Container>
      </View>

      <View style={{ backgroundColor: colors.negro }}>
        <Container style={styles.strip}>
          {['Croquetas', '✦', 'Empanaditas', '✦', 'Milanesitas', '✦', 'Bocaditos surtidos'].map((t, i) => (
            <Text key={i} style={styles.stripText}>
              {t}
            </Text>
          ))}
        </Container>
      </View>

      {/* Cómo funciona */}
      <Section onLayout={register('como')}>
        <View style={{ gap: 8 }}>
          <H2>Cómo funciona</H2>
          <P style={{ color: colors.texto2 }}>Tres pasos y la juntada está resuelta.</P>
        </View>
        <Row>
          <Card>
            <NumberBadge n="1" />
            <Text style={styles.cardTitle}>Elegí tu box</Text>
            <P style={styles.cardText}>
              Box x4 para la previa en casa o Box Fiesta para cuando son muchos. Pedilo ya o programalo para la
              hora de tu juntada.
            </P>
          </Card>
          <Card>
            <NumberBadge n="2" />
            <Text style={styles.cardTitle}>Lo preparamos al momento</Text>
            <P style={styles.cardText}>
              Salen de nuestra cocina recién hechos y doraditos, por delivery o para retirar.
            </P>
          </Card>
          <Card>
            <NumberBadge n="3" />
            <Text style={styles.cardTitle}>Abrís y a comer</Text>
            <P style={styles.cardText}>Nada de calentar ni cocinar: abrís el box, lo ponés en el medio y listo.</P>
          </Card>
        </Row>
      </Section>

      {/* Boxes */}
      <Section bg={colors.blanco} bordered onLayout={register('boxes')}>
        <View style={{ gap: 8 }}>
          <H2>Nuestros boxes</H2>
          <P style={{ color: colors.texto2 }}>Surtidos, para compartir y listos para comer.</P>
        </View>
        <Row>
          <Card style={styles.boxCard} basis={300}>
            <View style={[styles.boxArt, { backgroundColor: colors.crema }]}>
              <View style={styles.boxSmall}>
                <Text style={styles.boxLogo}>Bocadix</Text>
                <View style={styles.x4}>
                  <Text style={styles.x4Text}>x4</Text>
                </View>
              </View>
            </View>
            <View style={styles.boxBody}>
              <Text style={styles.boxTitle}>Box x4</Text>
              <P style={styles.cardText}>
                Para 4 personas. Surtido de croquetas, empanaditas y milanesitas. [CANTIDAD] bocaditos.
              </P>
              <View style={styles.priceRow}>
                <Text style={styles.price}>[PRECIO]</Text>
                <Btn label="Pedir" variant="yellow" onPress={() => scrollTo('comprar')} />
              </View>
            </View>
          </Card>
          <Card style={styles.boxCard} basis={300}>
            <View style={[styles.boxArt, { backgroundColor: colors.amarillo }]}>
              <View style={[styles.boxSmall, { width: 190 }]}>
                <Text style={styles.boxLogo}>Bocadix</Text>
                <Text style={styles.boxSub}>Box Fiesta x20</Text>
              </View>
            </View>
            <View style={styles.boxBody}>
              <Text style={styles.boxTitle}>Box Fiesta</Text>
              <P style={styles.cardText}>
                Para cumples, partidos y reuniones grandes. [CANTIDAD] bocaditos surtidos.
              </P>
              <View style={styles.priceRow}>
                <Text style={styles.price}>[PRECIO]</Text>
                <Btn label="Pedir" variant="yellow" onPress={() => scrollTo('comprar')} />
              </View>
            </View>
          </Card>
          <Card style={styles.boxCard} basis={300}>
            <View style={[styles.boxArt, { backgroundColor: colors.negro }]}>
              <Dix size={130} />
            </View>
            <View style={styles.boxBody}>
              <Text style={styles.boxTitle}>Eventos a medida</Text>
              <P style={styles.cardText}>
                Casamientos, empresas y eventos grandes. Armamos la cantidad y el surtido que necesites.
              </P>
              <View style={[styles.priceRow, { justifyContent: 'flex-end' }]}>
                <Btn label="Pedir presupuesto" onPress={() => scrollTo('comprar')} />
              </View>
            </View>
          </Card>
        </Row>
      </Section>

      {/* Juntadas */}
      <Section onLayout={register('juntadas')}>
        <H2>Para cada juntada</H2>
        <Row gap={16}>
          {juntadas.map((j) => (
            <View key={j.label} style={[styles.chip, { backgroundColor: j.bg }]}>
              <Text style={[styles.chipText, { color: j.fg }]}>{j.label}</Text>
            </View>
          ))}
        </Row>
      </Section>

      {/* Nosotros */}
      <Section bg={colors.kraft} bordered onLayout={register('nosotros')} style={styles.aboutRow}>
        <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 260, alignItems: 'center' }}>
          <View style={styles.aboutCircle}>
            <Dix size={200} />
          </View>
        </View>
        <View style={{ flexGrow: 2, flexShrink: 1, flexBasis: 460, gap: 18 }}>
          <H2>Hecho con manos de casa</H2>
          <P style={{ fontSize: 18, lineHeight: 29 }}>
            Bocadix nace de una idea simple: que la comida casera de siempre llegue a cualquier mesa, sin que nadie
            tenga que pasarse la tarde en la cocina.
          </P>
          <P style={{ fontSize: 18, lineHeight: 29 }}>
            Recetas de toda la vida, ingredientes de verdad y pequeñas cocinas de barrio que preparan y despachan
            cada box.
          </P>
          <View style={styles.quote}>
            <Text style={styles.quoteText}>Listos para comer, sin vueltas.</Text>
          </View>
        </View>
      </Section>

      {/* Dónde comprar */}
      <Section onLayout={register('comprar')}>
        <View style={{ gap: 8 }}>
          <H2>Dónde comprar</H2>
          <P style={{ color: colors.texto2 }}>Pedí por donde te quede más cómodo.</P>
        </View>
        <Row gap={20}>
          {canales.map((c) => (
            <Card key={c.title} bg={c.bg} basis={240} style={{ borderRadius: 24, gap: 8 }}>
              <Text style={[styles.cardTitle, { fontSize: 20 }]}>{c.title}</Text>
              <P style={styles.cardText}>{c.text}</P>
            </Card>
          ))}
        </Row>
      </Section>

      {/* Franquicias */}
      <Section bg={colors.negro} style={styles.franqRow}>
        <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 520, gap: 14 }}>
          <Text style={styles.franqEyebrow}>FRANQUICIAS</Text>
          <H2 color={colors.amarillo}>Sumate a la red Bocadix</H2>
          <P style={{ color: colors.crema, fontSize: 18, lineHeight: 28 }}>
            Abrí una mini cocina Bocadix en tu barrio y vendé por apps con una marca, un producto y un packaging que
            ya funcionan.
          </P>
        </View>
        <Btn label="Conocé el modelo" variant="yellow" href="/franquicias" />
      </Section>

      <View style={styles.footer}>
        <Container style={styles.footerInner}>
          <Logo size={48} />
          <Row gap={20} style={{ alignItems: 'center' }}>
            <Text style={styles.footerLink} onPress={() => scrollTo('boxes')}>
              Boxes
            </Text>
            <Text style={styles.footerLink} onPress={() => scrollTo('comprar')}>
              Dónde comprar
            </Text>
            <Text style={styles.footerLink}>@bocadix</Text>
          </Row>
          <Text style={styles.footerSmall}>© 2026 Bocadix</Text>
        </Container>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { borderBottomWidth: 3, borderColor: colors.negro },
  heroInner: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 40 },
  heroCircle: {
    borderRadius: 999,
    backgroundColor: colors.blanco,
    borderWidth: 3,
    borderColor: colors.negro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hello: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: colors.negro,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 6,
    transform: [{ rotate: '-4deg' }],
  },
  helloText: { fontFamily: fonts.hand, fontSize: 22, color: colors.amarillo },
  strip: { paddingVertical: 14, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 32, rowGap: 6 },
  stripText: { fontFamily: fonts.brush, fontSize: 30, color: colors.amarillo },
  cardTitle: { fontFamily: fonts.black, fontSize: 22, color: colors.negro },
  cardText: { fontSize: 16, lineHeight: 25, color: colors.texto2 },
  boxCard: { padding: 0, gap: 0, overflow: 'hidden' },
  boxArt: { height: 220, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderColor: colors.negro },
  boxSmall: {
    width: 150,
    height: 112,
    backgroundColor: colors.blanco,
    borderWidth: 2,
    borderColor: colors.negro,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxLogo: { fontFamily: fonts.brush, fontSize: 36, color: colors.negro },
  boxSub: { fontFamily: fonts.hand, fontSize: 16, color: colors.negro },
  x4: {
    position: 'absolute',
    top: -14,
    right: -14,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.negro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  x4Text: { fontFamily: fonts.brush, fontSize: 24, color: colors.amarillo },
  boxBody: { padding: 26, gap: 10, flexGrow: 1 },
  boxTitle: { fontFamily: fonts.black, fontSize: 24, color: colors.negro },
  priceRow: { marginTop: 'auto', paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontFamily: fonts.black, fontSize: 22, color: colors.negro },
  chip: {
    flexGrow: 1,
    flexBasis: 160,
    borderWidth: 2,
    borderColor: colors.negro,
    borderRadius: 22,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  chipText: { fontFamily: fonts.hand, fontSize: 26 },
  aboutRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 48 },
  aboutCircle: {
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: colors.amarillo,
    borderWidth: 3,
    borderColor: colors.negro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quote: {
    alignSelf: 'flex-start',
    backgroundColor: colors.blanco,
    borderWidth: 2,
    borderColor: colors.negro,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  quoteText: { fontFamily: fonts.hand, fontSize: 22, color: colors.negro },
  franqRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' },
  franqEyebrow: { fontFamily: fonts.black, fontSize: 13, letterSpacing: 3, color: colors.amarillo },
  footer: { backgroundColor: colors.amarillo, borderTopWidth: 3, borderColor: colors.negro },
  footerInner: {
    paddingVertical: 32,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  footerLink: { fontFamily: fonts.bold, fontSize: 14, color: colors.negro },
  footerSmall: { fontFamily: fonts.body, fontSize: 13, color: colors.negro },
});
