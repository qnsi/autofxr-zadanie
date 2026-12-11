import { useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import Svg, { Line, Path, Rect } from 'react-native-svg';

import { BrandColors, BrandFonts } from '@/constants/brand';
import { formatInteger, formatThousands } from '@/utils/format';
import type { DailySales } from '@/utils/random-purchase';

const CHART_HEIGHT = 140;
const LABEL_SPACE = 20; // room above the tallest bar for the selected value
const MAX_BAR_WIDTH = 24;
const CORNER_RADIUS = 4;
const Y_MAX = 100_000; // fixed scale so weeks are comparable between openings

type WeeklySalesChartProps = {
  data: DailySales[];
};

/** Column path with a rounded data-end and a square baseline. */
function columnPath(x: number, y: number, width: number, height: number) {
  const r = Math.min(CORNER_RADIUS, height, width / 2);
  const bottom = y + height;
  return [
    `M${x},${bottom}`,
    `V${y + r}`,
    `Q${x},${y} ${x + r},${y}`,
    `H${x + width - r}`,
    `Q${x + width},${y} ${x + width},${y + r}`,
    `V${bottom}`,
    'Z',
  ].join(' ');
}

export function WeeklySalesChart({ data }: WeeklySalesChartProps) {
  const [width, setWidth] = useState(0);
  const peakIndex = data.reduce((best, d, i) => (d.value > data[best].value ? i : best), 0);
  const [selectedIndex, setSelectedIndex] = useState(peakIndex);

  const total = data.reduce((sum, d) => sum + d.value, 0);
  const selected = data[selectedIndex];

  const handleLayout = (event: LayoutChangeEvent) => {
    setWidth(event.nativeEvent.layout.width);
  };

  const slotWidth = width / data.length;
  const barWidth = Math.min(MAX_BAR_WIDTH, slotWidth * 0.6);
  const plotHeight = CHART_HEIGHT - LABEL_SPACE;

  const accessibilitySummary = data.map((d) => `${d.day}: ${formatInteger(d.value)} zł`).join(', ');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Sprzedaż w tym tygodniu</Text>
        <Text style={styles.total}>{formatInteger(total)} zł</Text>
      </View>

      <View
        style={styles.plot}
        onLayout={handleLayout}
        accessible
        accessibilityRole="image"
        accessibilityLabel={`Sprzedaż w tym tygodniu. ${accessibilitySummary}`}>
        {width > 0 && (
          <>
            <Svg width={width} height={CHART_HEIGHT}>
              <Line
                x1={0}
                x2={width}
                y1={CHART_HEIGHT - 0.5}
                y2={CHART_HEIGHT - 0.5}
                stroke={BrandColors.border}
                strokeWidth={1}
              />
              {data.map((d, index) => {
                const barHeight = (d.value / Y_MAX) * plotHeight;
                const x = index * slotWidth + (slotWidth - barWidth) / 2;
                const y = CHART_HEIGHT - barHeight;
                const isSelected = index === selectedIndex;
                return (
                  <Path
                    key={d.day}
                    d={columnPath(x, y, barWidth, barHeight)}
                    fill={BrandColors.accent}
                    opacity={isSelected ? 1 : 0.35}
                  />
                );
              })}
              {/* Full-height hit targets, larger than the bars themselves. */}
              {data.map((d, index) => (
                <Rect
                  key={`hit-${d.day}`}
                  x={index * slotWidth}
                  y={0}
                  width={slotWidth}
                  height={CHART_HEIGHT}
                  fill="transparent"
                  onPress={() => setSelectedIndex(index)}
                />
              ))}
            </Svg>

            {/* Value label for the selected bar only. */}
            <Text
              pointerEvents="none"
              style={[
                styles.valueLabel,
                {
                  left: selectedIndex * slotWidth,
                  width: slotWidth,
                  top: CHART_HEIGHT - (selected.value / Y_MAX) * plotHeight - 18,
                },
              ]}>
              {formatThousands(selected.value)}
            </Text>
          </>
        )}
      </View>

      <View style={styles.dayLabels}>
        {data.map((d, index) => (
          <Text
            key={d.day}
            style={[styles.dayLabel, index === selectedIndex && styles.dayLabelSelected]}>
            {d.day}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 14,
    color: BrandColors.ink,
  },
  total: {
    fontFamily: BrandFonts.bold,
    fontSize: 12,
    color: BrandColors.textSecondary,
  },
  plot: {
    height: CHART_HEIGHT,
  },
  valueLabel: {
    position: 'absolute',
    textAlign: 'center',
    fontFamily: BrandFonts.bold,
    fontSize: 11,
    color: BrandColors.ink,
  },
  dayLabels: {
    flexDirection: 'row',
  },
  dayLabel: {
    flex: 1,
    textAlign: 'center',
    fontFamily: BrandFonts.semiBold,
    fontSize: 11,
    color: BrandColors.textSecondary,
  },
  dayLabelSelected: {
    fontFamily: BrandFonts.bold,
    color: BrandColors.ink,
  },
});
