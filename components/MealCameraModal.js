import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fonts } from '../theme';
import SquircleButton from './SquircleButton';

const { width, height } = Dimensions.get('window');

export default function MealCameraModal({ visible, onClose, onSubmit }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const cameraRef = useRef(null);

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const result = await cameraRef.current.takePictureAsync();
    setPhoto(result);
  };

  const handleClose = () => {
    setPhoto(null);
    onClose?.();
  };

  const handleSubmit = () => {
    onSubmit?.(photo);
    setPhoto(null);
    onClose?.();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Show Moka your meal</Text>
            <Pressable onPress={handleClose} hitSlop={10}>
              <Text style={styles.close}>Close</Text>
            </Pressable>
          </View>

          <View style={styles.body}>
            {!permission ? (
              <View style={styles.center}>
                <Text style={styles.muted}>Loading camera…</Text>
              </View>
            ) : !permission.granted ? (
              <View style={styles.center}>
                <Text style={styles.muted}>Moka needs camera access.</Text>
                <SquircleButton
                  style={styles.primaryBtn}
                  onPress={requestPermission}
                  fill={colors.accent}
                  cornerRadius={16}
                >
                  <Text style={styles.primaryBtnText}>Grant access</Text>
                </SquircleButton>
              </View>
            ) : photo ? (
              <Image source={{ uri: photo.uri }} style={styles.preview} resizeMode="cover" />
            ) : (
              <CameraView ref={cameraRef} style={styles.preview} facing="back" />
            )}
          </View>

          <View style={styles.footer}>
            {photo ? (
              <>
                <SquircleButton
                  style={styles.secondaryBtn}
                  onPress={() => setPhoto(null)}
                  fill={colors.card}
                  borderColor={colors.cardBorder}
                  borderWidth={1}
                  cornerRadius={16}
                >
                  <Text style={styles.secondaryBtnText}>Retake</Text>
                </SquircleButton>
                <SquircleButton
                  style={styles.primaryBtn}
                  onPress={handleSubmit}
                  fill={colors.accent}
                  cornerRadius={16}
                >
                  <Text style={styles.primaryBtnText}>Submit</Text>
                </SquircleButton>
              </>
            ) : (
              permission?.granted && (
                <Pressable style={styles.shutter} onPress={takePhoto} />
              )
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    width: width * 0.8,
    height: height * 0.8,
    backgroundColor: colors.background,
    borderRadius: 20,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  title: { fontFamily: fonts.semibold, fontSize: 24, color: colors.text },
  close: { fontFamily: fonts.medium, fontSize: 21, color: colors.textMuted },
  body: { flex: 1, paddingHorizontal: 18 },
  preview: { flex: 1, borderRadius: 14, overflow: 'hidden' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  muted: { fontFamily: fonts.regular, fontSize: 21, color: colors.textMuted },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 20,
  },
  shutter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.card,
    borderWidth: 4,
    borderColor: colors.accent,
  },
  primaryBtn: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontFamily: fonts.semibold, fontSize: 21, color: '#FFFFFF' },
  secondaryBtn: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { fontFamily: fonts.semibold, fontSize: 21, color: colors.text },
});
