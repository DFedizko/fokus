import { Image, StyleSheet, Text, View } from "react-native";

const Index = () => {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/Imagem foco.svg')} style={styles.image} />
      <View style={styles.actions}>
        <Text style={styles.timer}>25:00</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#021123',
    gap: 40,
  },
  image: {
    width: 310,
    height: 310,
  },
  actions: {
    paddingVertical: 24,
    paddingHorizontal: 24,
    backgroundColor: '#14448080',
    width: '80%',
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#144480',
  },
  timer: {
    color: '#FFF',
    fontSize: 53.7,
    fontWeight: 600,
    textAlign: 'center',
  }
});

export default Index;