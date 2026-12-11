/**
 * AutoFixer brand tokens used by the product page design.
 */

export const BrandColors = {
  ink: '#18212B',
  inkButton: '#1B2431',
  white: '#FFFFFF',
  pageBackground: '#EEF3F8',

  accent: '#EE4B1B',
  accentDark: '#C93A0B',
  rating: '#F65A20',
  star: '#F5A623',

  textSecondary: '#5B6573',
  textTertiary: '#3A4350',
  placeholder: '#AEB6C2',

  border: '#DDE3EA',
  borderStrong: '#CDD4DD',
  divider: '#EEF1F4',
  track: '#E4E9EF',

  success: '#007A39',
  successBright: '#009D4A',
  successBackground: '#E5F5EC',

  warmBackground: '#FFF2E9',
  warmBackgroundLight: '#FFF5EB',
  warmBackgroundLighter: '#FFF8F0',
  warmBorder: '#F7C7A6',
  avatarBackground: '#F3E2D3',

  inpostDark: '#222224',
  inpostYellow: '#FFC629',
} as const;

/** Montserrat families, one per weight (loaded in the root layout). */
export const BrandFonts = {
  regular: 'Montserrat_400Regular',
  semiBold: 'Montserrat_600SemiBold',
  bold: 'Montserrat_700Bold',
  extraBold: 'Montserrat_800ExtraBold',
} as const;
