import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styleSheet.container}>
      <Text>Hello, World!</Text>
    </View>
  );
}

const styleSheet = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
