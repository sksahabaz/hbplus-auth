import { Image } from 'react-native';

const LOGO = require('../../assets/logo.png');
const RATIO = 480 / 263; // logo.png width / height

export default function BrandMark({ size = 40 }) {
  return (
    <Image
      source={LOGO}
      style={{ height: size, width: size * RATIO }}
      resizeMode="contain"
      accessibilityLabel="HB+"
    />
  );
}
