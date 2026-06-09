import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getSvgPath } from 'figma-squircle';
import Svg, { Path } from 'react-native-svg';

export default function SquircleButton({
  children,
  onPress,
  fill = 'transparent',
  borderColor,
  borderWidth = 0,
  cornerRadius = 16,
  cornerSmoothing = 0.6,
  disabled,
  hitSlop,
  style,
}) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const { width, height } = size;

  const fillPath =
    width && height
      ? getSvgPath({ width, height, cornerRadius, cornerSmoothing })
      : '';

  const inset = borderWidth / 2;
  const strokePath =
    borderWidth && width && height
      ? getSvgPath({
          width: width - borderWidth,
          height: height - borderWidth,
          cornerRadius: Math.max(cornerRadius - inset, 0),
          cornerSmoothing,
        })
      : '';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={hitSlop}
      onLayout={(e) => setSize(e.nativeEvent.layout)}
      style={({ pressed }) => [style, pressed && styles.pressed]}
    >
      {!!fillPath && (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width={width} height={height}>
            <Path d={fillPath} fill={fill} />
            {!!strokePath && (
              <Path
                d={strokePath}
                fill="none"
                stroke={borderColor}
                strokeWidth={borderWidth}
                translateX={inset}
                translateY={inset}
              />
            )}
          </Svg>
        </View>
      )}
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.7 },
});
