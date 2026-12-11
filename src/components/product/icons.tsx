import type { ReactNode } from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { BrandColors } from '@/constants/brand';

type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

type StrokeIconProps = IconProps & { children: ReactNode };

function StrokeIcon({
  size = 24,
  color = BrandColors.ink,
  strokeWidth = 2,
  children,
}: StrokeIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round">
      {children}
    </Svg>
  );
}

const STAR_PATH = 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z';
const HEART_PATH =
  'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z';
const SHIELD_PATH = 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z';

export function ChevronLeftIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M15 18l-6-6 6-6" />
    </StrokeIcon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M9 6l6 6-6 6" />
    </StrokeIcon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M5 12h14M13 6l6 6-6 6" />
    </StrokeIcon>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d={HEART_PATH} />
    </StrokeIcon>
  );
}

export function CartIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Circle cx="9" cy="20" r="1.5" />
      <Circle cx="18" cy="20" r="1.5" />
      <Path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6" />
    </StrokeIcon>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Circle cx="11" cy="11" r="7" />
      <Path d="M20 20l-3.5-3.5" />
    </StrokeIcon>
  );
}

export function StarIcon({ size = 24, color = BrandColors.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={STAR_PATH} fill={color} />
    </Svg>
  );
}

export function StarOutlineIcon(props: IconProps) {
  return (
    <StrokeIcon {...props} strokeWidth={2}>
      <Path d={STAR_PATH} strokeLinecap="butt" strokeLinejoin="miter" />
    </StrokeIcon>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d={SHIELD_PATH} />
    </StrokeIcon>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d={SHIELD_PATH} />
      <Path d="M9 12l2 2 4-4" />
    </StrokeIcon>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M1 4h13v12H1zM14 8h4l4 4v4h-8z" />
      <Circle cx="5.5" cy="18.5" r="2" />
      <Circle cx="18.5" cy="18.5" r="2" />
    </StrokeIcon>
  );
}

export function TagIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z" />
      <Circle cx="7" cy="7" r="1.5" />
    </StrokeIcon>
  );
}

export function FlameIcon({ size = 24, color = BrandColors.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M12 22c4 0 7-2.7 7-6.5 0-3.5-2.5-6-4-8.5-.5 2-1.5 3-3 3.5C12 7 11 4 8.5 2 9 6 5 9 5 15.5 5 19.3 8 22 12 22z" />
    </Svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M20 6L9 17l-5-5" />
    </StrokeIcon>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M5 12h14" />
    </StrokeIcon>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M12 5v14M5 12h14" />
    </StrokeIcon>
  );
}

export function CarIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2.7-3.6A2 2 0 0 0 13.7 6H7.3a2 2 0 0 0-1.6.8L3 10.5 1.8 11A1 1 0 0 0 1 12v4c0 .6.4 1 1 1h2" />
      <Circle cx="7" cy="17" r="2" />
      <Circle cx="17" cy="17" r="2" />
      <Path d="M9 17h6" />
    </StrokeIcon>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Rect x="4" y="11" width="16" height="10" rx="2" />
      <Path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </StrokeIcon>
  );
}

export function ReturnIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <Path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <Path d="M3 3v5h5" />
    </StrokeIcon>
  );
}
