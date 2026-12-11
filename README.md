## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

## Brakuje

1. Haptyka.
2. Animowane pojawianie się elementów w drawerze. Sprężyste otwieranie i zamykanie gestem daje natywny BottomSheet. Zawartość (tekst,
   obraz, słupki wykresu) pojawia się jednak bez żadnej animacji. Np. słupki rosnące od zera (react-native-reanimated jest już
   zainstalowane) bardzo by tu pomogły.
3. Dane trzymane lokalnie, np. w JSON. Prawie wszystkie dane produktu (nazwa, ceny, opinie, korzyści, dostawa) są wpisane na sztywno w
   komponentach.
