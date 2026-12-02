import Svg, { Circle, ClipPath, Defs, Ellipse, G, Line, Mask, Path, Rect } from 'react-native-svg';

import { colors } from '@/theme';

const INK = colors.negro;

/** Dix, la mascota: un bocadito dorado y mordido, con anteojos y un palillo. */
export function Dix({ size = 120 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" accessibilityLabel="Dix, la mascota de Bocadix">
      <Defs>
        <Mask id="dixBite">
          <Rect x="0" y="0" width="200" height="200" fill="#fff" />
          <Circle cx="150" cy="50" r="22" fill="#000" />
        </Mask>
        <ClipPath id="dixBody">
          <Circle cx="96" cy="96" r="58" />
        </ClipPath>
      </Defs>
      <Ellipse cx="98" cy="190" rx="46" ry="5" fill={INK} opacity={0.12} />
      <Line x1="14" y1="78" x2="28" y2="84" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <Line x1="10" y1="100" x2="26" y2="100" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <Line x1="14" y1="122" x2="28" y2="116" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <Path d="M80 150 L70 176" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <Path d="M112 150 L126 174" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <Path d="M60 178 L74 178" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <Path d="M124 176 L138 172" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <Path d="M44 116 Q30 126 34 142" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <Path d="M150 112 Q166 104 170 88" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <Line x1="171" y1="92" x2="178" y2="40" stroke={colors.kraft} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="179" cy="34" r="8" fill={colors.amarillo} stroke={INK} strokeWidth="4" />
      <G mask="url(#dixBite)">
        <Circle cx="96" cy="96" r="58" fill={colors.amarillo} stroke={INK} strokeWidth="6" />
        <Circle cx="70" cy="70" r="3" fill={colors.amarilloOscuro} />
        <Circle cx="120" cy="132" r="3" fill={colors.amarilloOscuro} />
        <Circle cx="64" cy="128" r="2.5" fill={colors.amarilloOscuro} />
        <Circle cx="132" cy="84" r="2.5" fill={colors.amarilloOscuro} />
        <Circle cx="96" cy="60" r="2.5" fill={colors.amarilloOscuro} />
      </G>
      <G clipPath="url(#dixBody)">
        <Circle cx="150" cy="50" r="22" fill="none" stroke={INK} strokeWidth="6" />
      </G>
      <Path d="M62 92 Q62 84 70 84 L88 84 Q94 84 94 90 Q94 104 80 104 Q64 104 62 92 Z" fill={INK} />
      <Path d="M100 90 Q100 84 106 84 L124 84 Q132 84 132 92 Q130 104 114 104 Q100 104 100 90 Z" fill={INK} />
      <Path d="M94 88 L100 88" stroke={INK} strokeWidth="5" />
      <Path d="M70 89 L78 89" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <Path d="M108 89 L116 89" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <Path d="M80 118 Q97 132 114 116" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </Svg>
  );
}
