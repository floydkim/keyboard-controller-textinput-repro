/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import {
  KeyboardProvider,
  KeyboardAwareScrollView,
} from 'react-native-keyboard-controller';

function App() {
  return (
    <KeyboardProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <AppContent />
        </SafeAreaView>
      </SafeAreaProvider>
    </KeyboardProvider>
  );
}

const BIG_TEXT = `Where does it come from?
Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the certain source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of The Extremes of Good and Evil by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit..", comes from a line in section 1.10.32.

s
s
s
`;

function AppContent() {
  const [_, setText] = useState('');

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.content}
      style={styles.container}
    >
      <View style={styles.spacer} />
      <TextInput
        multiline={true}
        defaultValue={BIG_TEXT}
        placeholder="TextInput#10"
        style={styles.input}
        onChangeText={setText}
      />
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: 50,
  },
  spacer: {
    height: 400,
  },
  input: {
    width: '100%',
    borderWidth: 2,
    borderColor: 'black',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
});

export default App;
